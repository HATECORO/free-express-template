/**
 * 联系表单服务
 * 处理联系表单消息的创建和查询
 */

const { queryMysql } = require('@/DBhelper/dbManager');
const { mysql } = require('../models/sqlQueries');

/**
 * 创建联系消息
 * @param {Object} data - 消息数据
 * @param {number|null} data.userId - 用户ID（可选）
 * @param {string} data.name - 姓名
 * @param {string} data.email - 邮箱
 * @param {string|null} data.brand - 品牌名称（可选）
 * @param {string} data.message - 消息内容
 * @param {string} data.ipAddress - IP地址
 * @param {string} data.userAgent - UserAgent
 * @returns {Promise<Object>} 创建的消息记录
 */
const createContactMessage = async ({
  userId = null,
  name,
  email,
  brand = null,
  message,
  ipAddress = null,
  userAgent = null
}) => {
  try {
    // 参数验证
    if (!name || !email || !message) {
      throw new Error('Name, email, and message are required');
    }

    // 邮箱格式验证
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      throw new Error('Invalid email format');
    }

    // 数据清理和长度限制（防止注入和过大数据）
    const cleanedName = String(name).trim().substring(0, 100);
    const cleanedEmail = String(email).trim().toLowerCase().substring(0, 255);
    const cleanedBrand = brand ? String(brand).trim().substring(0, 255) : null;
    const cleanedMessage = String(message).trim().substring(0, 10000); // 限制消息长度为10000字符
    const cleanedIpAddress = ipAddress ? String(ipAddress).trim().substring(0, 45) : null;
    const cleanedUserAgent = userAgent ? String(userAgent).trim().substring(0, 500) : null;

    // 确保 userId 是数字或 null，不会是 undefined
    const finalUserId = (userId !== null && userId !== undefined) ? Number(userId) : null;
    
    // 调试日志：确认传递给 SQL 的参数
    console.log('[ContactService] Creating contact message with params:', {
      userId: finalUserId,
      userIdType: typeof finalUserId,
      name: cleanedName,
      email: cleanedEmail,
      brand: cleanedBrand,
      messageLength: cleanedMessage.length,
      ipAddress: cleanedIpAddress
    });

    // 使用参数化查询防止SQL注入
    const result = await queryMysql(
      mysql.contactMessage.create,
      [
        finalUserId, // 使用处理后的 userId
        cleanedName,
        cleanedEmail,
        cleanedBrand,
        cleanedMessage,
        cleanedIpAddress,
        cleanedUserAgent,
        'pending' // 默认状态为待处理
      ]
    );
    
    console.log('[ContactService] Insert result:', {
      insertId: result.insertId,
      affectedRows: result.affectedRows
    });

    // 获取创建的消息
    const [createdMessage] = await queryMysql(
      mysql.contactMessage.findById,
      [result.insertId]
    );

    return createdMessage;
  } catch (error) {
    console.error('Error creating contact message:', error);
    throw error;
  }
};

/**
 * 根据ID获取消息
 * @param {number} id - 消息ID
 * @returns {Promise<Object|null>} 消息记录
 */
const getContactMessageById = async (id) => {
  try {
    const [message] = await queryMysql(
      mysql.contactMessage.findById,
      [id]
    );
    return message || null;
  } catch (error) {
    console.error('Error getting contact message by id:', error);
    throw error;
  }
};

/**
 * 根据用户ID获取消息列表
 * @param {number} userId - 用户ID
 * @param {number} limit - 每页数量
 * @param {number} offset - 偏移量
 * @returns {Promise<Array>} 消息列表
 */
const getContactMessagesByUserId = async (userId, limit = 10, offset = 0) => {
  try {
    return await queryMysql(
      mysql.contactMessage.findByUserId,
      [userId, limit, offset]
    );
  } catch (error) {
    console.error('Error getting contact messages by user id:', error);
    throw error;
  }
};

/**
 * 根据邮箱获取消息列表
 * @param {string} email - 邮箱
 * @param {number} limit - 每页数量
 * @param {number} offset - 偏移量
 * @returns {Promise<Array>} 消息列表
 */
const getContactMessagesByEmail = async (email, limit = 10, offset = 0) => {
  try {
    const cleanedEmail = String(email).trim().toLowerCase();
    return await queryMysql(
      mysql.contactMessage.findByEmail,
      [cleanedEmail, limit, offset]
    );
  } catch (error) {
    console.error('Error getting contact messages by email:', error);
    throw error;
  }
};

module.exports = {
  createContactMessage,
  getContactMessageById,
  getContactMessagesByUserId,
  getContactMessagesByEmail
};

