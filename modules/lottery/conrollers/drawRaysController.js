const { Controller } = require('@utils/decorators');
const { drawRays: drawRaysService } = require('../services');

// 抽奖控制器
const drawRaysController = Controller({ 
  requiredParams: ['email', 'storeName', 'activity'],
  source: 'body'
})(drawRaysService);

module.exports = drawRaysController;
