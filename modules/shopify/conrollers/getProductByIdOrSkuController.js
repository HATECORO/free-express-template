const { Controller } = require('@utils/decorators');
const { getProductByIdOrSku: getProductByIdOrSkuService } = require('../services');

// Controller decorator - 只验证storeName必填，productId和sku的验证在service层处理
const getProductByIdOrSkuController = Controller({ 
  requiredParams: ['storeName'] 
})(getProductByIdOrSkuService);

module.exports = getProductByIdOrSkuController; 