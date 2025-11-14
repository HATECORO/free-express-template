/**
 * 认证服务
 * 处理用户注册、登录等业务逻辑
 */

const bcrypt = require('bcrypt');
const crypto = require('crypto');
const { queryMysql } = require('@/DBhelper/dbManager');
const { generateToken } = require('@utils/jwtUtils');
const { mysql } = require('../models/sqlQueries');

/**
 * 注册用户
 * @param {Object} userData - 用户数据
 * @param {string} userData.username - 用户名
 * @param {string} userData.email - 邮箱
 * @param {string} userData.password - 密码
 * @param {string} [userData.phone] - 手机号（可选）
 * @returns {Promise<Object>} 创建的用户信息（不包含密码）
 */
const register = async (userData) => {
  const { username, email, password, phone = null } = userData;

  // 验证必填字段
  if (!username || !email || !password) {
    throw new Error('Username, email and password are required');
  }

  // 验证邮箱格式
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    throw new Error('Invalid email format');
  }

  // 验证密码强度（至少8位，包含字母和数字）
  if (password.length < 8) {
    throw new Error('Password must be at least 8 characters long');
  }
  if (!/(?=.*[a-zA-Z])(?=.*\d)/.test(password)) {
    throw new Error('Password must contain at least one letter and one number');
  }

  // 检查用户名是否已存在
  const usernameCheckResult = await queryMysql(mysql.user.checkUsernameExists, [username]);
  if (usernameCheckResult && usernameCheckResult.length > 0 && usernameCheckResult[0].count > 0) {
    throw new Error('Username already exists');
  }

  // 检查邮箱是否已存在
  const emailCheckResult = await queryMysql(mysql.user.checkEmailExists, [email]);
  if (emailCheckResult && emailCheckResult.length > 0 && emailCheckResult[0].count > 0) {
    throw new Error('Email already exists');
  }

  // 如果提供了手机号，检查是否已存在
  if (phone) {
    const phoneCheckResult = await queryMysql(mysql.user.checkPhoneExists, [phone]);
    if (phoneCheckResult && phoneCheckResult.length > 0 && phoneCheckResult[0].count > 0) {
      throw new Error('Phone number already exists');
    }
  }

  // 加密密码
  const saltRounds = 10;
  const passwordHash = await bcrypt.hash(password, saltRounds);

  // 生成邮箱验证令牌
  const emailVerificationToken = crypto.randomBytes(32).toString('hex');

  // 创建用户 - 使用事务确保数据一致性
  const profile = JSON.stringify({});
  const { executeTransaction, getMysqlPool } = require('@/DBhelper/dbManager');
  
  let userId;
  await executeTransaction(async (connection) => {
    // 执行 INSERT
    const [insertResult] = await connection.execute(mysql.user.create, [
      username,
      email,
      passwordHash,
      phone,
      'inactive', // 新用户默认为未激活状态，需要验证邮箱
      'user', // 默认角色为普通用户
      0, // 邮箱未验证
      profile
    ]);
    
    userId = insertResult.insertId;
    
    // 设置邮箱验证令牌
    await connection.execute(mysql.user.setEmailVerificationToken, [emailVerificationToken, userId]);
  });

  // 获取创建的用户信息（不包含敏感信息）
  const userResult = await queryMysql(mysql.user.findById, [userId]);
  const user = userResult && userResult.length > 0 ? userResult[0] : null;
  
  if (!user) {
    throw new Error('Failed to create user');
  }

  return {
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      phone: user.phone,
      status: user.status,
      role: user.role,
      email_verified: user.email_verified,
      created_at: user.created_at
    },
    emailVerificationToken // 返回令牌用于发送验证邮件
  };
};

/**
 * 用户登录
 * @param {Object} credentials - 登录凭证
 * @param {string} credentials.username - 用户名或邮箱
 * @param {string} credentials.password - 密码
 * @param {string} [credentials.ip] - 登录IP地址
 * @returns {Promise<Object>} 用户信息和token
 */
const login = async (credentials) => {
  const { username, password, ip = null } = credentials;

  if (!username || !password) {
    throw new Error('Username and password are required');
  }

  // 判断是用户名还是邮箱登录
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(username);
  const query = isEmail ? mysql.user.findByEmail : mysql.user.findByUsername;
  
  // 查找用户
  const users = await queryMysql(query, [username]);
  if (users.length === 0) {
    throw new Error('Invalid username or password');
  }

  const user = users[0];

  // 检查账户是否被锁定
  if (user.locked_until && new Date(user.locked_until) > new Date()) {
    const lockedMinutes = Math.ceil((new Date(user.locked_until) - new Date()) / 1000 / 60);
    throw new Error(`Account is locked. Please try again in ${lockedMinutes} minutes.`);
  }

  // 检查账户状态
  if (user.status === 'banned') {
    throw new Error('Account has been banned');
  }

  // 验证密码
  const isPasswordValid = await bcrypt.compare(password, user.password_hash);
  if (!isPasswordValid) {
    // 增加登录失败次数
    await queryMysql(mysql.user.incrementFailedLoginAttempts, [user.id]);
    throw new Error('Invalid username or password');
  }

  // 重置登录失败次数
  await queryMysql(mysql.user.resetFailedLoginAttempts, [user.id]);

  // 更新登录信息
  await queryMysql(mysql.user.updateLoginInfo, [ip, user.id]);

  // 生成JWT token
  const token = generateToken({
    id: user.id,
    username: user.username,
    email: user.email,
    role: user.role
  });

  // 获取用户信息（不包含敏感信息）
  const userInfoResult = await queryMysql(mysql.user.findById, [user.id]);
  if (!userInfoResult || userInfoResult.length === 0) {
    throw new Error('User not found');
  }
  
  const userInfo = userInfoResult[0];
  
  // 解析 profile 字段（如果是字符串则解析，如果已经是对象则直接使用）
  let profile = null;
  if (userInfo.profile) {
    if (typeof userInfo.profile === 'string') {
      try {
        profile = JSON.parse(userInfo.profile);
      } catch (e) {
        console.warn('Failed to parse user profile:', e);
        profile = null;
      }
    } else if (typeof userInfo.profile === 'object') {
      profile = userInfo.profile;
    }
  }

  return {
    user: {
      id: userInfo.id,
      username: userInfo.username,
      email: userInfo.email,
      phone: userInfo.phone,
      avatar: userInfo.avatar,
      status: userInfo.status,
      role: userInfo.role,
      email_verified: userInfo.email_verified,
      phone_verified: userInfo.phone_verified,
      last_login_at: userInfo.last_login_at,
      login_count: userInfo.login_count,
      profile: profile,
      created_at: userInfo.created_at
    },
    token
  };
};

/**
 * 根据ID获取用户信息
 * @param {number} userId - 用户ID
 * @returns {Promise<Object>} 用户信息
 */
const getUserById = async (userId) => {
  const users = await queryMysql(mysql.user.findById, [userId]);
  if (!users || users.length === 0) {
    throw new Error('User not found');
  }
  
  const user = users[0];
  
  // 解析 profile 字段（如果是字符串则解析，如果已经是对象则直接使用）
  let profile = null;
  if (user.profile) {
    if (typeof user.profile === 'string') {
      try {
        profile = JSON.parse(user.profile);
      } catch (e) {
        console.warn('Failed to parse user profile:', e);
        profile = null;
      }
    } else if (typeof user.profile === 'object') {
      profile = user.profile;
    }
  }
  
  return {
    ...user,
    profile: profile
  };
};

/**
 * 验证邮箱
 * @param {string} token - 邮箱验证令牌
 * @returns {Promise<Object>} 验证结果
 */
const verifyEmail = async (token) => {
  const users = await queryMysql(mysql.user.findByEmailVerificationToken, [token]);
  if (users.length === 0) {
    throw new Error('Invalid or expired verification token');
  }

  const user = users[0];
  await queryMysql(mysql.user.verifyEmail, [user.id]);

  return {
    success: true,
    message: 'Email verified successfully'
  };
};

module.exports = {
  register,
  login,
  getUserById,
  verifyEmail
};

