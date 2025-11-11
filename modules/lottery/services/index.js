/**
 * 抽奖模块服务统一导出
 */

const drawLottery = require('./drawLottery');
const claimPrize = require('./claimPrize');
const drawRays = require('./drawRays');
const checkPrizeStock = require('./checkPrizeStock');
const getUserRecords = require('./getUserRecords');
const getGiftCardsByEmail = require('./getGiftCardsByEmail');
module.exports = {
  drawLottery,
  claimPrize,
  drawRays,
  checkPrizeStock,
  getUserRecords,
  getGiftCardsByEmail
};
