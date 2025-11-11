const { Controller } = require('@utils/decorators');
const { getUserRecords } = require('../services');

// 查询抽奖记录控制器
const getUserRecordsController = Controller({ 
  requiredParams: ['email', 'storeName', 'activity'],
  source: 'body'
})(getUserRecords);

module.exports = getUserRecordsController;

