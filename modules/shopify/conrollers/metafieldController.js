const { Controller } = require('@utils/decorators');
const metafieldService = require('../services/metafieldService');

// 设置元字段控制器
const setMetafieldsController = Controller({ 
  requiredParams: ['storeName'],
  source: 'body'
})(metafieldService.setMetafields);

// 删除元字段控制器
const deleteMetafieldsController = Controller({ 
  requiredParams: ['storeName'],
  source: 'body'
})(metafieldService.deleteMetafields);

// 获取Shop元字段控制器
const getShopMetafieldsController = Controller({ 
  requiredParams: ['storeName']
})(metafieldService.getShopMetafields);

// 获取Product元字段控制器
const getProductMetafieldsController = Controller({ 
  requiredParams: ['storeName']
})(metafieldService.getProductMetafields);

// 获取Collection元字段控制器
const getCollectionMetafieldsController = Controller({ 
  requiredParams: ['storeName']
})(metafieldService.getCollectionMetafields);

// 获取Customer元字段控制器
const getCustomerMetafieldsController = Controller({ 
  requiredParams: ['storeName']
})(metafieldService.getCustomerMetafields);

module.exports = {
  setMetafields: setMetafieldsController,
  deleteMetafields: deleteMetafieldsController,
  getShopMetafields: getShopMetafieldsController,
  getProductMetafields: getProductMetafieldsController,
  getCollectionMetafields: getCollectionMetafieldsController,
  getCustomerMetafields: getCustomerMetafieldsController
}; 