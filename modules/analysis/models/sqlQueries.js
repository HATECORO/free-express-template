/**
 * Analysis模块相关的SQL查询语句
 */

const mysql = {
  analysisRecord: {
    // 创建分析记录
    create: `INSERT INTO analysis_records 
             (user_id, brand_name, request_data, response_data, analysis_method, ai_provider, overall_score, ip_address, user_agent, status, error_message, response_time_ms) 
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    
    // 根据ID查找记录
    findById: 'SELECT * FROM analysis_records WHERE id = ? LIMIT 1',
    
    // 根据用户ID查找记录（分页）
    findByUserId: `SELECT * FROM analysis_records 
                   WHERE user_id = ? 
                   ORDER BY created_at DESC 
                   LIMIT ? OFFSET ?`,
    
    // 根据品牌名称查找记录
    findByBrandName: `SELECT * FROM analysis_records 
                      WHERE brand_name = ? 
                      ORDER BY created_at DESC 
                      LIMIT ? OFFSET ?`,
    
    // 统计用户的分析次数
    countByUserId: 'SELECT COUNT(*) as count FROM analysis_records WHERE user_id = ?',
    
    // 统计IP的分析次数（未登录用户）
    countByIp: 'SELECT COUNT(*) as count FROM analysis_records WHERE ip_address = ? AND user_id IS NULL',
    
    // 获取用户最近的分析记录
    getRecentByUserId: `SELECT * FROM analysis_records 
                        WHERE user_id = ? 
                        ORDER BY created_at DESC 
                        LIMIT ?`,
    
    // 获取热门品牌（分析次数最多的品牌）
    getPopularBrands: `SELECT brand_name, COUNT(*) as count 
                       FROM analysis_records 
                       WHERE created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)
                       GROUP BY brand_name 
                       ORDER BY count DESC 
                       LIMIT ?`
  },
  
  userUsageQuota: {
    // 根据用户ID查找配额
    findByUserId: 'SELECT * FROM user_usage_quota WHERE user_id = ? LIMIT 1',
    
    // 根据IP和UserAgent哈希查找配额（未登录用户）
    findByIpAndUserAgent: 'SELECT * FROM user_usage_quota WHERE ip_address = ? AND user_agent_hash = ? AND user_id IS NULL LIMIT 1',
    
    // 创建用户配额
    create: `INSERT INTO user_usage_quota 
             (user_id, ip_address, user_agent_hash, quota_type, total_quota, used_count, remaining_quota) 
             VALUES (?, ?, ?, ?, ?, ?, ?)`,
    
    // 更新使用次数
    incrementUsage: `UPDATE user_usage_quota 
                     SET used_count = used_count + 1,
                         remaining_quota = CASE 
                           WHEN remaining_quota IS NOT NULL AND remaining_quota > 0 THEN remaining_quota - 1
                           ELSE remaining_quota
                         END,
                         updated_at = CURRENT_TIMESTAMP
                     WHERE id = ?`,
    
    // 更新配额
    updateQuota: `UPDATE user_usage_quota 
                  SET total_quota = ?,
                      remaining_quota = ?,
                      quota_type = ?,
                      expires_at = ?,
                      updated_at = CURRENT_TIMESTAMP
                  WHERE id = ?`,
    
    // 重置配额（用于定期重置）
    resetQuota: `UPDATE user_usage_quota 
                 SET used_count = 0,
                     remaining_quota = total_quota,
                     reset_at = CURRENT_TIMESTAMP,
                     updated_at = CURRENT_TIMESTAMP
                 WHERE id = ? AND reset_at IS NOT NULL AND reset_at < NOW()`
  }
};

module.exports = {
  mysql
};

