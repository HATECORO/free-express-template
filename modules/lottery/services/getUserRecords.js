const { _res } = require('@middleware/errorHandler');
const { mysql } = require('../models/sqlQueries');
const { queryMysql } = require('@/DBhelper/dbManager');

/**
 * 根据 email、storeName 和 activity 查询所有抽奖记录
 */
const getUserRecords = async (req, res, next) => {
  try {
    const { email, storeName, activity } = req.body;

    if (!email || !storeName || !activity) {
      return _res['400'](res, req.t('lottery.params_required'));
    }

    // 1. 查询用户的所有抽奖记录（从 shopify_lottery_draws）
    const drawRecords = await queryMysql(mysql.lottery.getUserDrawRecordsByEmailAndStore, [email, storeName, activity]);

    if (!drawRecords || drawRecords.length === 0) {
      return _res['200'](res, {
        email,
        storeName,
        activity,
        total: 0,
        records: []
      }, req.t('lottery.no_win_records'));
    }

    // 2. 解析并返回所有字段
    const recordsWithParsedData = drawRecords.map((record) => {
      // 解析 prize_detail JSON 字段
      let prizeDetail = null;
      try {
        prizeDetail = typeof record.prize_detail === 'string' 
          ? JSON.parse(record.prize_detail) 
          : record.prize_detail;
      } catch (error) {
        console.error(`[getUserRecords] 解析 prize_detail 失败:`, error);
        prizeDetail = record.prize_detail; // 如果解析失败，使用原始值
      }

      // 解析 limit 字段（可能是 JSON 字符串）
      let limitData = null;
      if (record.limit) {
        try {
          limitData = typeof record.limit === 'string' ? JSON.parse(record.limit) : record.limit;
        } catch (error) {
          console.error(`[getUserRecords] 解析 limit 字段失败:`, error);
          limitData = record.limit; // 如果解析失败，使用原始值
        }
      }

      // 返回所有字段，包括解析后的 prize_detail 和 limit
      return {
        id: record.id,
        email: record.email,
        storeName: record.store_name,
        activity: record.activity,
        prizeDetail: prizeDetail,
        limit: limitData,
        createdAt: record.created_at
      };
    });

    return _res['200'](res, {
      email,
      storeName,
      activity,
      total: recordsWithParsedData.length,
      records: recordsWithParsedData
    }, req.t('lottery.win_records_fetched'));

  } catch (error) {
    console.error('[getUserRecords] 查询抽奖记录失败:', error);
    next(error);
  }
};

module.exports = getUserRecords;

