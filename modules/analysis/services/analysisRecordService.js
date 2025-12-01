/**
 * 分析记录服务
 * 处理分析记录的创建、查询和使用次数检查
 */

const crypto = require('crypto');
const { queryMysql, executeTransaction } = require('@/DBhelper/dbManager');
const { mysql } = require('../models/sqlQueries');

// 配额配置
const QUOTA_CONFIG = {
  // 未登录用户配额
  GUEST: {
    totalQuota: 1,
    quotaType: 'free'
  },
  // 登录用户配额
  USER: {
    totalQuota: 100,
    quotaType: 'free'
  },
  // 付费用户配额
  PAID: {
    totalQuota: 0, // 0表示无限制
    quotaType: 'paid'
  }
};

/**
 * 生成UserAgent哈希值
 * @param {string} userAgent - UserAgent字符串
 * @returns {string} 哈希值
 */
function hashUserAgent(userAgent) {
  if (!userAgent) return null;
  return crypto.createHash('sha256').update(userAgent).digest('hex');
}

/**
 * 检查用户是否可以使用分析功能
 * @param {Object} options - 选项
 * @param {number|null} options.userId - 用户ID（登录用户）
 * @param {string} options.ipAddress - IP地址
 * @param {string} options.userAgent - UserAgent
 * @returns {Promise<Object>} 检查结果 { canUse: boolean, remainingQuota: number, quotaId: number|null, message: string }
 */
const checkUsageQuota = async ({ userId = null, ipAddress = null, userAgent = null }) => {
  try {
    console.log('[Quota Check] Starting quota check:', { userId, ipAddress, userAgent: userAgent ? 'provided' : 'missing' });
    let quota = null;
    let quotaId = null;

    if (userId) {
      // 登录用户：根据用户ID查找配额
      console.log('[Quota Check] Checking quota for logged in user:', userId);
      const quotaResult = await queryMysql(mysql.userUsageQuota.findByUserId, [userId]);
      console.log('[Quota Check] Quota result for user:', quotaResult);
      if (quotaResult && quotaResult.length > 0) {
        quota = quotaResult[0];
        quotaId = quota.id;
        console.log('[Quota Check] Found existing quota:', { id: quota.id, total: quota.total_quota, used: quota.used_count, remaining: quota.remaining_quota });
      } else {
        // 创建新用户的配额记录
        const createResult = await executeTransaction(async (connection) => {
          const [result] = await connection.execute(mysql.userUsageQuota.create, [
            userId,
            null, // ip_address
            null, // user_agent_hash
            QUOTA_CONFIG.USER.quotaType,
            QUOTA_CONFIG.USER.totalQuota,
            0, // used_count
            QUOTA_CONFIG.USER.totalQuota // remaining_quota
          ]);
          return result;
        });
        quotaId = createResult.insertId;
        quota = {
          id: quotaId,
          user_id: userId,
          total_quota: QUOTA_CONFIG.USER.totalQuota,
          used_count: 0,
          remaining_quota: QUOTA_CONFIG.USER.totalQuota,
          quota_type: QUOTA_CONFIG.USER.quotaType
        };
      }
    } else {
      // 未登录用户：根据IP和UserAgent查找配额
      const userAgentHash = hashUserAgent(userAgent);
      console.log('[Quota Check] Checking quota for guest user:', { ipAddress, userAgentHash: userAgentHash ? 'provided' : 'missing' });
      const quotaResult = await queryMysql(mysql.userUsageQuota.findByIpAndUserAgent, [ipAddress, userAgentHash]);
      console.log('[Quota Check] Quota result for guest:', quotaResult);
      if (quotaResult && quotaResult.length > 0) {
        quota = quotaResult[0];
        quotaId = quota.id;
        console.log('[Quota Check] Found existing quota for guest:', { id: quota.id, total: quota.total_quota, used: quota.used_count, remaining: quota.remaining_quota });
      } else {
        // 创建未登录用户的配额记录
        const createResult = await executeTransaction(async (connection) => {
          const [result] = await connection.execute(mysql.userUsageQuota.create, [
            null, // user_id
            ipAddress,
            userAgentHash,
            QUOTA_CONFIG.GUEST.quotaType,
            QUOTA_CONFIG.GUEST.totalQuota,
            0, // used_count
            QUOTA_CONFIG.GUEST.totalQuota // remaining_quota
          ]);
          return result;
        });
        quotaId = createResult.insertId;
        quota = {
          id: quotaId,
          user_id: null,
          ip_address: ipAddress,
          user_agent_hash: userAgentHash,
          total_quota: QUOTA_CONFIG.GUEST.totalQuota,
          used_count: 0,
          remaining_quota: QUOTA_CONFIG.GUEST.totalQuota,
          quota_type: QUOTA_CONFIG.GUEST.quotaType
        };
      }
    }

    // 检查配额是否过期
    if (quota.expires_at && new Date(quota.expires_at) < new Date()) {
      return {
        canUse: false,
        remainingQuota: 0,
        quotaId: quotaId,
        message: 'Quota has expired'
      };
    }

    // 检查是否激活
    if (!quota.is_active) {
      return {
        canUse: false,
        remainingQuota: 0,
        quotaId: quotaId,
        message: 'Quota is not active'
      };
    }

    // 检查剩余配额
    // total_quota = 0 表示无限制
    if (quota.total_quota === 0) {
      return {
        canUse: true,
        remainingQuota: -1, // -1表示无限制
        quotaId: quotaId,
        message: 'Unlimited quota'
      };
    }

    const remainingQuota = quota.remaining_quota !== null ? quota.remaining_quota : quota.total_quota - quota.used_count;
    console.log('[Quota Check] Calculated remaining quota:', { 
      remaining_quota: quota.remaining_quota, 
      total_quota: quota.total_quota, 
      used_count: quota.used_count,
      calculated: remainingQuota 
    });
    
    if (remainingQuota <= 0) {
      console.log('[Quota Check] Quota exceeded, denying access');
      return {
        canUse: false,
        remainingQuota: 0,
        quotaId: quotaId,
        isLoggedIn: !!userId,
        message: userId 
          ? 'You have reached your analysis limit (100 uses). Please contact us for more quota.' 
          : 'You have reached the free analysis limit. Please login or register to get more uses.'
      };
    }

    console.log('[Quota Check] Quota available, allowing access');
    return {
      canUse: true,
      remainingQuota: remainingQuota,
      quotaId: quotaId,
      message: 'Quota available'
    };
  } catch (error) {
    console.error('Check usage quota error:', error);
    // 出错时允许使用（避免影响正常功能）
    return {
      canUse: true,
      remainingQuota: -1,
      quotaId: null,
      message: 'Quota check failed, allowing usage'
    };
  }
};

/**
 * 增加使用次数
 * @param {number} quotaId - 配额ID
 * @returns {Promise<void>}
 */
const incrementUsage = async (quotaId) => {
  if (!quotaId) return;
  
  try {
    await queryMysql(mysql.userUsageQuota.incrementUsage, [quotaId]);
  } catch (error) {
    console.error('Increment usage error:', error);
    // 不抛出错误，避免影响主流程
  }
};

/**
 * 创建分析记录
 * @param {Object} recordData - 记录数据
 * @param {number|null} recordData.userId - 用户ID
 * @param {string} recordData.brandName - 品牌名称
 * @param {Object} recordData.requestData - 请求数据
 * @param {Object} recordData.responseData - 响应数据
 * @param {string} recordData.analysisMethod - 分析方法
 * @param {string} recordData.aiProvider - AI提供商
 * @param {number} recordData.overallScore - 总体评分
 * @param {string} recordData.ipAddress - IP地址
 * @param {string} recordData.userAgent - UserAgent
 * @param {string} recordData.status - 状态（success/failed/error）
 * @param {string} recordData.errorMessage - 错误信息
 * @param {number} recordData.responseTimeMs - 响应时间（毫秒）
 * @returns {Promise<number>} 记录ID
 */
const createAnalysisRecord = async (recordData) => {
  const {
    userId = null,
    brandName,
    requestData = null,
    responseData = null,
    analysisMethod = null,
    aiProvider = null,
    overallScore = null,
    ipAddress = null,
    userAgent = null,
    status = 'success',
    errorMessage = null,
    responseTimeMs = null
  } = recordData;

  try {
    const requestDataJson = requestData ? JSON.stringify(requestData) : null;
    const responseDataJson = responseData ? JSON.stringify(responseData) : null;

    const result = await executeTransaction(async (connection) => {
      const [insertResult] = await connection.execute(mysql.analysisRecord.create, [
        userId,
        brandName,
        requestDataJson,
        responseDataJson,
        analysisMethod,
        aiProvider,
        overallScore,
        ipAddress,
        userAgent,
        status,
        errorMessage,
        responseTimeMs
      ]);
      return insertResult;
    });

    return result.insertId;
  } catch (error) {
    console.error('Create analysis record error:', error);
    throw error;
  }
};

/**
 * 获取用户的分析记录
 * @param {number} userId - 用户ID
 * @param {number} limit - 限制数量
 * @param {number} offset - 偏移量
 * @returns {Promise<Array>} 分析记录列表
 */
const getUserAnalysisRecords = async (userId, limit = 10, offset = 0) => {
  try {
    // 确保 limit 和 offset 是整数类型（MySQL 要求）
    const limitInt = parseInt(limit, 10) || 10;
    const offsetInt = parseInt(offset, 10) || 0;
    const userIdInt = parseInt(userId, 10);
    
    if (isNaN(userIdInt)) {
      throw new Error('Invalid user ID');
    }
    
    // MySQL2 对 LIMIT 和 OFFSET 的参数绑定可能有问题，使用字符串拼接（已验证为整数）
    // 注意：这里 limitInt 和 offsetInt 已经验证为整数，不会有 SQL 注入风险
    const query = `SELECT * FROM analysis_records 
                   WHERE user_id = ? 
                   ORDER BY created_at DESC 
                   LIMIT ${limitInt} OFFSET ${offsetInt}`;
    
    const records = await queryMysql(query, [userIdInt]);
    return records || [];
  } catch (error) {
    console.error('Get user analysis records error:', error);
    throw error;
  }
};

/**
 * 获取用户的分析次数统计
 * @param {number|null} userId - 用户ID（null表示未登录用户）
 * @param {string} ipAddress - IP地址（未登录用户使用）
 * @returns {Promise<number>} 分析次数
 */
const getUserAnalysisCount = async (userId = null, ipAddress = null) => {
  try {
    if (userId) {
      const result = await queryMysql(mysql.analysisRecord.countByUserId, [userId]);
      return result && result.length > 0 ? result[0].count : 0;
    } else if (ipAddress) {
      const result = await queryMysql(mysql.analysisRecord.countByIp, [ipAddress]);
      return result && result.length > 0 ? result[0].count : 0;
    }
    return 0;
  } catch (error) {
    console.error('Get user analysis count error:', error);
    return 0;
  }
};

module.exports = {
  checkUsageQuota,
  incrementUsage,
  createAnalysisRecord,
  getUserAnalysisRecords,
  getUserAnalysisCount,
  QUOTA_CONFIG
};

