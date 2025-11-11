const { Controller } = require('@utils/decorators');
const { checkPrizeStock: checkPrizeStockService } = require('../services');

// 检查奖品库存控制器
const checkPrizeStockController = Controller({ 
  requiredParams: ['storeName', 'activity'],
  source: 'body'
})(checkPrizeStockService);

module.exports = checkPrizeStockController;

