const { Controller } = require('@/utils/decorators');
const ipLocationService = require('../services/ipLocationService');

/**
 * IP位置信息控制器
 * 使用装饰器模式，无需参数验证
 */
const IpLocationController = Controller({})(ipLocationService);

module.exports = IpLocationController;
