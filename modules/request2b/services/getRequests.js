const dbManager = require('@/DBhelper/dbManager');
const { mysql } = require('../models/sqlQueries');
const { _res } = require('@middleware/errorHandler');

// 获取所有请求数据
const getRequests = async (req, res, next) => {
  try {
    // 使用MySQL连接执行查询
    const requests = await dbManager.exec(mysql.request.getAllRequests);
    if (requests && requests.length > 0) {
      return _res['200'](res, requests);
    } else {
      return _res['200'](res, [], 'api.common.not_found');
    }
  } catch (error) {
    console.error('数据库查询错误:', error);
    error.msgKey = 'api.common.error';
    next(error);
  }
};

module.exports = getRequests;
