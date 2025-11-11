const { Controller } = require('@/utils/decorators');
const { metaobjects } = require('../services');

// 创建 Metaobject 控制器 - 指定参数来源为 body
const CreateMetaobjectController = Controller({
  requiredParams: ['storeName', 'type', 'handle', 'fields'],
  source: 'body'
})(metaobjects.createMetaobjectService);

// 更新 Metaobject 控制器 - 指定参数来源为 body
const UpdateMetaobjectController = Controller({
  requiredParams: ['storeName', 'id', 'type', 'handle', 'fields'],
  source: 'body'
})(metaobjects.updateMetaobjectService);

// 删除 Metaobject 控制器 - 指定参数来源为 body
const DeleteMetaobjectController = Controller({
  requiredParams: ['storeName', 'id'],
  source: 'body'
})(metaobjects.deleteMetaobjectService);

// 查询 Metaobject 控制器 - 参数来源为 query
const GetMetaobjectController = Controller({
  requiredParams: ['storeName', 'id'],
  source: 'query'
})(metaobjects.getMetaobjectService);

// 查询 Metaobject 类型控制器 - 参数来源为 query
const GetMetaobjectTypeController = Controller({
  requiredParams: ['storeName', 'handle'],
  source: 'query'
})(metaobjects.getMetaobjectTypeService);

// 查询 Metaobjects 列表控制器 - 参数来源为 query
const GetMetaobjectsController = Controller({
  requiredParams: ['storeName', 'type'],
  source: 'query'
})(metaobjects.getMetaobjectsService);

// 查询所有 Metaobject 类型控制器 - 参数来源为 query
const GetMetaobjectTypesController = Controller({
  requiredParams: ['storeName'],
  source: 'query'
})(metaobjects.getMetaobjectTypesService);

// 创建 Metaobject 定义控制器 - 指定参数来源为 body
const CreateMetaobjectDefinitionController = Controller({
  requiredParams: ['storeName', 'name', 'type', 'fieldDefinitions'],
  source: 'body'
})(metaobjects.createMetaobjectDefinitionService);

// 获取 Metaobject 定义控制器 - 指定参数来源为 query
const GetMetaobjectDefinitionController = Controller({
  requiredParams: ['storeName', 'id'],
  source: 'query'
})(metaobjects.getMetaobjectDefinitionService);

// 获取所有 Metaobject 定义控制器 - 指定参数来源为 query
const GetMetaobjectDefinitionsController = Controller({
  requiredParams: ['storeName'],
  source: 'query'
})(metaobjects.getMetaobjectDefinitionsService);

// 删除 Metaobject 定义控制器 - 指定参数来源为 body
const DeleteMetaobjectDefinitionController = Controller({
  requiredParams: ['storeName', 'id'],
  source: 'body'
})(metaobjects.deleteMetaobjectDefinitionService);

module.exports = {
  CreateMetaobjectController,
  UpdateMetaobjectController,
  DeleteMetaobjectController,
  GetMetaobjectController,
  GetMetaobjectTypeController,
  GetMetaobjectsController,
  GetMetaobjectTypesController,
  CreateMetaobjectDefinitionController,
  GetMetaobjectDefinitionController,
  GetMetaobjectDefinitionsController,
  DeleteMetaobjectDefinitionController
};
