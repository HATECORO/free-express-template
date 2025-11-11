const { _res } = require('@middleware/errorHandler');
const prize = require('../prize/prize');
const { mysql } = require('../models/sqlQueries');
const { queryMysql } = require('@/DBhelper/dbManager');

/**
 * 检查某个站点、某个活动的奖品库存
 */
const checkPrizeStock = async (req, res, next) => {
  try {
    const { storeName, activity } = req.body;
    const prizes = prize[storeName];
    if (!storeName || !activity) {
      return _res['400'](res, req.t('lottery.params_required'));
    }


    if (!prizes) {
      return _res['400'](res, req.t('lottery.store_not_found'));
    }

    // 过滤出当前活动的奖品
    const activityPrizes = prizes.filter(p => p.activity === activity);

    if (!activityPrizes || activityPrizes.length === 0) {
      return _res['400'](res, req.t('lottery.no_prizes_for_activity'));
    }

    // 一次性查询所有奖品的中奖次数（批量查询更高效）
    let winStatsMap = {};
    try {
      const winStatsResult = await queryMysql(mysql.lottery.getPrizeWinStats, [
        storeName,
        activity
      ]);
      // 将查询结果转换为 Map，方便快速查找
      winStatsMap = winStatsResult.reduce((map, item) => {
        map[item.prize_id] = item.win_count;
        return map;
      }, {});
    } catch (error) {
      console.error('[checkPrizeStock] 批量查询奖品中奖统计失败:', error);
      // 如果批量查询失败，返回错误信息
      return _res['500'](res, req.t('lottery.query_prize_stats_failed'));
    }

    // 遍历奖品列表，匹配中奖次数
    const prizeStockList = activityPrizes.map((prizeItem) => {
      const currentWinCount = winStatsMap[prizeItem.prizeId] || 0;
      const remaining = Math.max(0, prizeItem.max - currentWinCount);
      const hasStock = remaining > 0;

      return {
        prizeId: prizeItem.prizeId,
        name: prizeItem.name || prizeItem.prizeId,
        type: prizeItem.type,
        max: prizeItem.max,
        currentWinCount: currentWinCount,
        remaining: remaining,
        hasStock: hasStock
      };
    });

    // 检查是否所有奖品都没有库存
    const allOutOfStock = prizeStockList.every(item => item.hasStock === false);

    return _res['200'](res, {
      storeName,
      activity,
      allOutOfStock,
      totalPrizes: prizeStockList.length,
      availablePrizes: prizeStockList.filter(p => p.hasStock === true).length
    }, req.t('lottery.prize_stock_info'));

  } catch (error) {
    console.error('[checkPrizeStock] 检查奖品库存失败:', error);
    next(error);
  }
};

module.exports = checkPrizeStock;

