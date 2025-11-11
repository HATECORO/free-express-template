const { Controller } = require('@utils/decorators');
const { drawLottery: drawLotteryService } = require('../services');

// 抽奖控制器
const drawLotteryController = Controller({ 
  requiredParams: ['email', 'storeName', 'activity'],
  source: 'body'
})(drawLotteryService);

module.exports = drawLotteryController;
