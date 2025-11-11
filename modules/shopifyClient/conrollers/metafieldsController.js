const { Controller } = require('@/utils/decorators');
const { metafields } = require('../services');

// 创建 Metafield 控制器 - 指定参数来源为 body
const CreateMetafieldController = Controller({
  requiredParams: ['storeName', 'ownerId', 'namespace', 'key', 'value', 'type'],
  source: 'body'
})(metafields.createMetafieldService);

// 更新 Metafield 控制器 - 指定参数来源为 body
const UpdateMetafieldController = Controller({
  requiredParams: ['storeName', 'id', 'namespace', 'key', 'value', 'type'],
  source: 'body'
})(metafields.updateMetafieldService);

// 删除 Metafield 控制器 - 指定参数来源为 body
const DeleteMetafieldController = Controller({
  requiredParams: ['storeName', 'id'],
  source: 'body'
})(metafields.deleteMetafieldService);

// 查询 Metafield 控制器 - 参数来源为 query
const GetMetafieldController = Controller({
  requiredParams: ['storeName', 'id'],
  source: 'query'
})(metafields.getMetafieldService);

// 查询资源的 Metafields 控制器 - 参数来源为 query
const GetMetafieldsController = Controller({
  requiredParams: ['storeName', 'ownerId'],
  source: 'query'
})(metafields.getMetafieldsService);

module.exports = {
  CreateMetafieldController,
  UpdateMetafieldController,
  DeleteMetafieldController,
  GetMetafieldController,
  GetMetafieldsController
};
