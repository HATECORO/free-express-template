/**
 * 抽奖模块控制器统一导出
 */

const drawLotteryController = require('./drawLotteryController');
const claimPrizeController = require('./claimPrizeController');
const drawRaysController = require('./drawRaysController');
const checkPrizeStockController = require('./checkPrizeStockController');
const getUserRecordsController = require('./getUserRecordsController');
const getGiftCardsByEmailController = require('./getGiftCardsByEmailController');

module.exports = {
  drawLottery: drawLotteryController,
  claimPrize: claimPrizeController,
  drawRays: drawRaysController,
  checkPrizeStock: checkPrizeStockController,
  getUserRecords: getUserRecordsController,
  getGiftCardsByEmail: getGiftCardsByEmailController
};
