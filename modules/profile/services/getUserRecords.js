/**
 * 获取用户分析记录服务
 */
const { getUserAnalysisRecords, getUserAnalysisCount } = require('../../analysis/services/analysisRecordService');

/**
 * 获取用户的分析记录列表
 * @param {number} userId - 用户ID
 * @param {number} page - 页码（从1开始）
 * @param {number} pageSize - 每页数量
 * @returns {Promise<Object>} 包含记录列表和分页信息
 */
const getUserRecords = async (userId, page = 1, pageSize = 10) => {
  try {
    // 确保参数是整数类型
    const pageNum = parseInt(page, 10) || 1;
    const pageSizeNum = parseInt(pageSize, 10) || 10;
    const offset = (pageNum - 1) * pageSizeNum;
    
    // 获取记录列表（确保 limit 和 offset 是整数）
    const records = await getUserAnalysisRecords(userId, pageSizeNum, offset);
    
    // 获取总记录数
    const totalCount = await getUserAnalysisCount(userId);
    const totalPages = Math.ceil(totalCount / pageSizeNum);
    
    // 解析JSON字段
    const formattedRecords = records.map(record => {
      let requestData = null;
      let responseData = null;
      
      try {
        if (record.request_data) {
          requestData = typeof record.request_data === 'string' 
            ? JSON.parse(record.request_data) 
            : record.request_data;
        }
        if (record.response_data) {
          responseData = typeof record.response_data === 'string' 
            ? JSON.parse(record.response_data) 
            : record.response_data;
        }
      } catch (error) {
        console.error('Error parsing JSON data for record:', record.id, error);
      }
      
      return {
        id: record.id,
        brandName: record.brand_name,
        overallScore: record.overall_score,
        analysisMethod: record.analysis_method,
        aiProvider: record.ai_provider,
        status: record.status,
        errorMessage: record.error_message,
        responseTimeMs: record.response_time_ms,
        createdAt: record.created_at,
        requestData,
        responseData
      };
    });
    
    return {
      records: formattedRecords,
      pagination: {
        currentPage: pageNum,
        pageSize: pageSizeNum,
        totalCount,
        totalPages,
        hasNext: pageNum < totalPages,
        hasPrev: pageNum > 1
      }
    };
  } catch (error) {
    console.error('Get user records error:', error);
    throw error;
  }
};

/**
 * 获取单条分析记录的详细信息
 * @param {number} recordId - 记录ID
 * @param {number} userId - 用户ID（用于验证记录归属）
 * @returns {Promise<Object|null>} 记录详情或null
 */
const getRecordDetail = async (recordId, userId) => {
  try {
    const { queryMysql } = require('../../../DBhelper/dbManager');
    const { mysql } = require('../../analysis/models/sqlQueries');
    
    // 查询记录（确保属于该用户）
    const records = await queryMysql(mysql.analysisRecord.findById, [recordId]);
    
    if (!records || records.length === 0) {
      return null;
    }
    
    const record = records[0];
    
    // 验证记录归属
    if (record.user_id !== userId) {
      return null; // 记录不属于该用户
    }
    
    // 解析JSON字段
    let requestData = null;
    let responseData = null;
    
    try {
      if (record.request_data) {
        requestData = typeof record.request_data === 'string' 
          ? JSON.parse(record.request_data) 
          : record.request_data;
      }
      if (record.response_data) {
        responseData = typeof record.response_data === 'string' 
          ? JSON.parse(record.response_data) 
          : record.response_data;
      }
    } catch (error) {
      console.error('Error parsing JSON data for record:', record.id, error);
    }
    
    return {
      id: record.id,
      brandName: record.brand_name,
      overallScore: record.overall_score,
      analysisMethod: record.analysis_method,
      aiProvider: record.ai_provider,
      status: record.status,
      errorMessage: record.error_message,
      responseTimeMs: record.response_time_ms,
      ipAddress: record.ip_address,
      userAgent: record.user_agent,
      createdAt: record.created_at,
      updatedAt: record.updated_at,
      requestData,
      responseData
    };
  } catch (error) {
    console.error('Get record detail error:', error);
    throw error;
  }
};

module.exports = {
  getUserRecords,
  getRecordDetail
};

