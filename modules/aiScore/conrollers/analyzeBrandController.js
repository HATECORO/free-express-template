const { Controller } = require('@utils/decorators');
const { analyzeBrand } = require('../services');

/**
 * 分析品牌控制器
 * 需要brandName参数（从body中获取）
 */
const AnalyzeBrandController = Controller({
  requiredParams: ['brandName'],
  source: 'body' // 指定从body中获取参数
})(analyzeBrand);

module.exports = AnalyzeBrandController;

