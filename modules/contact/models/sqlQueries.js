/**
 * Contact模块相关的SQL查询语句
 * 使用参数化查询防止SQL注入
 */

const mysql = {
  contactMessage: {
    // 创建联系消息
    create: `INSERT INTO contact_messages 
             (user_id, name, email, brand, message, ip_address, user_agent, status) 
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    
    // 根据ID查找消息
    findById: 'SELECT * FROM contact_messages WHERE id = ? LIMIT 1',
    
    // 根据用户ID查找消息（分页）
    findByUserId: `SELECT * FROM contact_messages 
                   WHERE user_id = ? 
                   ORDER BY created_at DESC 
                   LIMIT ? OFFSET ?`,
    
    // 根据邮箱查找消息
    findByEmail: `SELECT * FROM contact_messages 
                  WHERE email = ? 
                  ORDER BY created_at DESC 
                  LIMIT ? OFFSET ?`,
    
    // 根据状态查找消息（分页）
    findByStatus: `SELECT * FROM contact_messages 
                   WHERE status = ? 
                   ORDER BY created_at DESC 
                   LIMIT ? OFFSET ?`,
    
    // 获取所有消息（分页，管理员用）
    findAll: `SELECT * FROM contact_messages 
              ORDER BY created_at DESC 
              LIMIT ? OFFSET ?`,
    
    // 统计用户的消息数量
    countByUserId: 'SELECT COUNT(*) as count FROM contact_messages WHERE user_id = ?',
    
    // 统计邮箱的消息数量
    countByEmail: 'SELECT COUNT(*) as count FROM contact_messages WHERE email = ?',
    
    // 统计各状态的消息数量
    countByStatus: 'SELECT status, COUNT(*) as count FROM contact_messages GROUP BY status',
    
    // 更新消息状态
    updateStatus: `UPDATE contact_messages 
                   SET status = ?,
                       updated_at = CURRENT_TIMESTAMP
                   WHERE id = ?`,
    
    // 更新消息状态并添加管理员备注
    updateStatusWithNotes: `UPDATE contact_messages 
                            SET status = ?,
                                admin_notes = ?,
                                updated_at = CURRENT_TIMESTAMP
                            WHERE id = ?`,
    
    // 标记为已回复
    markAsReplied: `UPDATE contact_messages 
                    SET status = 'replied',
                        replied_at = CURRENT_TIMESTAMP,
                        replied_by = ?,
                        updated_at = CURRENT_TIMESTAMP
                    WHERE id = ?`
  }
};

module.exports = {
  mysql
};

