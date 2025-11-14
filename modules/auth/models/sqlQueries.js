/**
 * Auth模块相关的SQL查询语句
 */

const mysql = {
  user: {
    // 根据用户名查找用户
    findByUsername: 'SELECT * FROM users WHERE username = ? AND status != "banned" LIMIT 1',
    
    // 根据邮箱查找用户
    findByEmail: 'SELECT * FROM users WHERE email = ? AND status != "banned" LIMIT 1',
    
    // 根据ID查找用户
    findById: 'SELECT id, username, email, phone, avatar, status, role, email_verified, phone_verified, last_login_at, login_count, profile, created_at, updated_at FROM users WHERE id = ? LIMIT 1',
    
    // 创建用户
    create: `INSERT INTO users (username, email, password_hash, phone, status, role, email_verified, profile) 
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    
    // 更新用户信息
    update: `UPDATE users SET 
             username = COALESCE(?, username),
             email = COALESCE(?, email),
             phone = COALESCE(?, phone),
             avatar = COALESCE(?, avatar),
             profile = COALESCE(?, profile),
             updated_at = CURRENT_TIMESTAMP
             WHERE id = ?`,
    
    // 更新密码
    updatePassword: 'UPDATE users SET password_hash = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
    
    // 更新最后登录信息
    updateLoginInfo: `UPDATE users SET 
                      last_login_at = CURRENT_TIMESTAMP,
                      last_login_ip = ?,
                      login_count = login_count + 1,
                      failed_login_attempts = 0,
                      updated_at = CURRENT_TIMESTAMP
                      WHERE id = ?`,
    
    // 增加登录失败次数
    incrementFailedLoginAttempts: `UPDATE users SET 
                                   failed_login_attempts = failed_login_attempts + 1,
                                   locked_until = CASE 
                                     WHEN failed_login_attempts >= 4 THEN DATE_ADD(NOW(), INTERVAL 30 MINUTE)
                                     ELSE locked_until
                                   END,
                                   updated_at = CURRENT_TIMESTAMP
                                   WHERE id = ?`,
    
    // 重置登录失败次数
    resetFailedLoginAttempts: `UPDATE users SET 
                               failed_login_attempts = 0,
                               locked_until = NULL,
                               updated_at = CURRENT_TIMESTAMP
                               WHERE id = ?`,
    
    // 设置重置密码令牌
    setResetPasswordToken: `UPDATE users SET 
                            reset_password_token = ?,
                            reset_password_expires = DATE_ADD(NOW(), INTERVAL 1 HOUR),
                            updated_at = CURRENT_TIMESTAMP
                            WHERE email = ?`,
    
    // 根据重置密码令牌查找用户
    findByResetToken: 'SELECT * FROM users WHERE reset_password_token = ? AND reset_password_expires > NOW() LIMIT 1',
    
    // 清除重置密码令牌
    clearResetPasswordToken: `UPDATE users SET 
                              reset_password_token = NULL,
                              reset_password_expires = NULL,
                              updated_at = CURRENT_TIMESTAMP
                              WHERE id = ?`,
    
    // 设置邮箱验证令牌
    setEmailVerificationToken: `UPDATE users SET 
                                email_verification_token = ?,
                                email_verification_expires = DATE_ADD(NOW(), INTERVAL 24 HOUR),
                                updated_at = CURRENT_TIMESTAMP
                                WHERE id = ?`,
    
    // 根据邮箱验证令牌查找用户
    findByEmailVerificationToken: 'SELECT * FROM users WHERE email_verification_token = ? AND email_verification_expires > NOW() LIMIT 1',
    
    // 验证邮箱
    verifyEmail: `UPDATE users SET 
                  email_verified = 1,
                  email_verification_token = NULL,
                  email_verification_expires = NULL,
                  status = 'active',
                  updated_at = CURRENT_TIMESTAMP
                  WHERE id = ?`,
    
    // 更新账户状态
    updateStatus: `UPDATE users SET 
                   status = ?,
                   updated_at = CURRENT_TIMESTAMP
                   WHERE id = ?`,
    
    // 检查用户名是否存在
    checkUsernameExists: 'SELECT COUNT(*) as count FROM users WHERE username = ?',
    
    // 检查邮箱是否存在
    checkEmailExists: 'SELECT COUNT(*) as count FROM users WHERE email = ?',
    
    // 检查手机号是否存在
    checkPhoneExists: 'SELECT COUNT(*) as count FROM users WHERE phone = ? AND phone IS NOT NULL'
  }
};

module.exports = {
  mysql
};

