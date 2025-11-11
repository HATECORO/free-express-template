const { _res } = require('@middleware/errorHandler');
const { metaobjects } = require('../models');
const { _fetch } = require('@utils/_fetch');

// 创建 Metaobject 服务
const createMetaobjectService = async (req, res, next) => {
  try {
    const { storeName, type, handle, fields } = req.body;

    const store = req._store.getStoreByName(storeName);

    if (!type || !handle || !fields) {
      return _res['400'](res, 'api.common.invalid_params', {
        params: 'type, handle, fields'
      });
    }

    // 验证 fields 结构
    if (!Array.isArray(fields) || fields.length === 0) {
      return _res['400'](res, { error: 'Fields must be a non-empty array' });
    }

    // 验证每个 field 的基本结构 - 允许空字符串值
    for (let i = 0; i < fields.length; i++) {
      const field = fields[i];
      if (!field.key || field.value === undefined || field.value === null) {
        return _res['400'](res, {
          error: `Field at index ${i} is missing required 'key' or 'value' field`
        });
      }
    }

    const variables = {
      metaobject: {
        type,
        handle,
        fields
      }
    };

    const result = await _fetch({
      store,
      query: metaobjects.createMetaobject,
      variables
    });

    if (result.data.metaobjectCreate.userErrors && result.data.metaobjectCreate.userErrors.length > 0) {
      return _res['400'](res, {
        error: 'Metaobject creation failed',
        userErrors: result.data.metaobjectCreate.userErrors
      });
    }

    return _res['200'](res, result.data.metaobjectCreate.metaobject);
  } catch (error) {
    console.log('CreateMetaobject Error:', error);
    next(error);
  }
};

// 更新 Metaobject 服务
const updateMetaobjectService = async (req, res, next) => {
  try {
    const { storeName, id, type, handle, fields } = req.body;

    const store = req._store.getStoreByName(storeName);

    if (!id || !type || !handle || !fields) {
      return _res['400'](res, 'api.common.invalid_params', {
        params: 'id, type, handle, fields'
      });
    }

    // 验证 fields 结构
    if (!Array.isArray(fields) || fields.length === 0) {
      return _res['400'](res, { error: 'Fields must be a non-empty array' });
    }

    // 验证每个 field 的基本结构 - 允许空字符串值
    for (let i = 0; i < fields.length; i++) {
      const field = fields[i];
      if (!field.key || field.value === undefined || field.value === null) {
        return _res['400'](res, {
          error: `Field at index ${i} is missing required 'key' or 'value' field`
        });
      }
    }

    const variables = {
      metaobject: {
        id,
        type,
        handle,
        fields
      }
    };

    const result = await _fetch({
      store,
      query: metaobjects.updateMetaobject,
      variables
    });

    if (result.data.metaobjectUpdate.userErrors && result.data.metaobjectUpdate.userErrors.length > 0) {
      return _res['400'](res, {
        error: 'Metaobject update failed',
        userErrors: result.data.metaobjectUpdate.userErrors
      });
    }

    return _res['200'](res, result.data.metaobjectUpdate.metaobject);
  } catch (error) {
    console.log('UpdateMetaobject Error:', error);
    next(error);
  }
};

// 删除 Metaobject 服务
const deleteMetaobjectService = async (req, res, next) => {
  try {
    const { storeName, id } = req.body;

    const store = req._store.getStoreByName(storeName);

    if (!id) {
      return _res['400'](res, 'api.common.invalid_params', {
        params: 'id'
      });
    }

    const variables = {
      metaobject: {
        id
      }
    };

    const result = await _fetch({
      store,
      query: metaobjects.deleteMetaobject,
      variables
    });

    if (result.data.metaobjectDelete.userErrors && result.data.metaobjectDelete.userErrors.length > 0) {
      return _res['400'](res, {
        error: 'Metaobject deletion failed',
        userErrors: result.data.metaobjectDelete.userErrors
      });
    }

    return _res['200'](res, {
      message: 'Metaobject deleted successfully',
      deletedId: result.data.metaobjectDelete.deletedMetaobjectId
    });
  } catch (error) {
    console.log('DeleteMetaobject Error:', error);
    next(error);
  }
};

// 查询 Metaobject 服务
const getMetaobjectService = async (req, res, next) => {
  try {
    const { storeName, id } = req.query;

    const store = req._store.getStoreByName(storeName);

    if (!id) {
      return _res['400'](res, 'api.common.invalid_params', {
        params: 'id'
      });
    }

    const variables = { id };

    const result = await _fetch({
      store,
      query: metaobjects.getMetaobject,
      variables
    });

    return _res['200'](res, result.data.metaobject);
  } catch (error) {
    console.log('GetMetaobject Error:', error);
    next(error);
  }
};

// 查询 Metaobject 类型服务
const getMetaobjectTypeService = async (req, res, next) => {
  try {
    const { storeName, handle } = req.query;

    const store = req._store.getStoreByName(storeName);

    if (!handle) {
      return _res['400'](res, 'api.common.invalid_params', {
        params: 'handle'
      });
    }

    const variables = { handle };

    const result = await _fetch({
      store,
      query: metaobjects.getMetaobjectType,
      variables
    });

    return _res['200'](res, result.data.metaobjectType);
  } catch (error) {
    console.log('GetMetaobjectType Error:', error);
    next(error);
  }
};

// 查询 Metaobjects 列表服务
const getMetaobjectsService = async (req, res, next) => {
  try {
    const { storeName, type, first = 50, after } = req.query;

    const store = req._store.getStoreByName(storeName);

    if (!type) {
      return _res['400'](res, 'api.common.invalid_params', {
        params: 'type'
      });
    }

    const variables = { type, first: parseInt(first) };
    if (after) variables.after = after;

    const result = await _fetch({
      store,
      query: metaobjects.getMetaobjects,
      variables
    });

    return _res['200'](res, result.data.metaobjects);
  } catch (error) {
    console.log('GetMetaobjects Error:', error);
    next(error);
  }
};

// 查询所有 Metaobject 类型服务
const getMetaobjectTypesService = async (req, res, next) => {
  try {
    const { storeName, first = 50, after } = req.query;

    const store = req._store.getStoreByName(storeName);

    const variables = { first: parseInt(first) };
    if (after) variables.after = after;

    const result = await _fetch({
      store,
      query: metaobjects.getMetaobjectTypes,
      variables
    });

    return _res['200'](res, result.data.metaobjectTypes);
  } catch (error) {
    console.log('GetMetaobjectTypes Error:', error);
    next(error);
  }
};

// 创建 Metaobject 定义服务
const createMetaobjectDefinitionService = async (req, res) => {
  try {
    const { storeName, name, type, description, fieldDefinitions, access, capabilities } = req.body;

    // 验证必需参数
    if (!storeName || !name || !type || !fieldDefinitions || !Array.isArray(fieldDefinitions)) {
      return _res['400'](res, 'api.common.invalid_params', {
        params: 'storeName, name, type, fieldDefinitions'
      });
    }

    // 验证字段定义
    for (let i = 0; i < fieldDefinitions.length; i++) {
      const field = fieldDefinitions[i];
      if (!field.key || !field.type || !field.name) {
        return _res['400'](res, 'api.common.field_validation_error', {
          fieldIndex: i,
          missingFields: 'key, type, name'
        });
      }
    }

    // 获取商店配置
    const store = req._store.getStoreByName(storeName);
    
    if (!store) {
      return _res['400'](res, 'api.common.store_not_found', {
        storeName
      });
    }

    // 构建 GraphQL 变量
    const variables = {
      definition: {
        name,
        type,
        fieldDefinitions,
        ...(description && { description }),
        ...(access && { access }),
        ...(capabilities && { capabilities })
      }
    };

    // 调用 Shopify GraphQL API
    const result = await _fetch({
      store,
      query: metaobjects.createMetaobjectDefinition,
      variables
    });

    if (result.data && result.data.metaobjectDefinitionCreate) {
      const { metaobjectDefinition, userErrors } = result.data.metaobjectDefinitionCreate;
      
      if (userErrors && userErrors.length > 0) {
        return _res['400'](res, 'api.common.graphql_errors', {
          userErrors
        });
      }

      return _res['200'](res, {
        message: 'Metaobject definition created successfully',
        data: metaobjectDefinition
      });
    } else {
      return _res['500'](res, 'api.common.unknown_error', {
        error: 'Failed to create metaobject definition'
      });
    }
  } catch (error) {
    console.error('Error creating metaobject definition:', error);
    return _res['500'](res, 'api.common.internal_error', {
      error: error.message
    });
  }
};

// 获取 Metaobject 定义服务
const getMetaobjectDefinitionService = async (req, res) => {
  try {
    const { storeName, id } = req.query;

    if (!storeName || !id) {
      return _res['400'](res, 'api.common.invalid_params', {
        params: 'storeName, id'
      });
    }

    // 获取商店配置
    const store = req._store.getStoreByName(storeName);
    
    if (!store) {
      return _res['400'](res, {
        error: `Store '${storeName}' not found in configuration`
      });
    }

    const variables = { id };
    const result = await _fetch({
      store,
      query: metaobjects.getMetaobjectDefinition,
      variables
    });

    if (result.data && result.data.metaobjectDefinition) {
      return _res['200'](res, {
        data: result.data.metaobjectDefinition
      });
    } else {
      return _res['404'](res, 'api.common.resource_not_found', {
        resource: 'Metaobject definition'
      });
    }
  } catch (error) {
    console.error('Error getting metaobject definition:', error);
    return _res['500'](res, 'api.common.internal_error', {
      error: error.message
    });
  }
};

// 获取所有 Metaobject 定义服务
const getMetaobjectDefinitionsService = async (req, res) => {
  try {
    const { storeName, first = 50 } = req.query;

    if (!storeName) {
      return _res['400'](res, 'api.common.invalid_params', {
        params: 'storeName'
      });
    }

    // 获取商店配置
    const store = req._store.getStoreByName(storeName);
    
    if (!store) {
      return _res['400'](res, {
        error: `Store '${storeName}' not found in configuration`
      });
    }

    const variables = { first: parseInt(first) };
    const result = await _fetch({
      store,
      query: metaobjects.getMetaobjectDefinitions,
      variables
    });

    if (result.data && result.data.metaobjectDefinitions) {
      return _res['200'](res, {
        data: result.data.metaobjectDefinitions.nodes
      });
    } else {
      return _res['404'](res, {
        error: 'No metaobject definitions found'
      });
    }
  } catch (error) {
    console.error('Error getting metaobject definitions:', error);
    return _res['500'](res, {
      error: 'Internal server error',
      message: error.message
    });
  }
};

// 删除 Metaobject 定义服务
const deleteMetaobjectDefinitionService = async (req, res) => {
  try {
    const { storeName, id } = req.body;

    if (!storeName || !id) {
      return _res['400'](res, 'api.common.invalid_params', {
        params: 'storeName, id'
      });
    }

    // 获取商店配置
    const store = req._store.getStoreByName(storeName);
    
    if (!store) {
      return _res['400'](res, 'api.common.store_not_found', {
        storeName
      });
    }

    const variables = { id };
    const result = await _fetch({
      store,
      query: metaobjects.deleteMetaobjectDefinition,
      variables
    });

    if (result.data && result.data.metaobjectDefinitionDelete) {
      const { deletedId, userErrors } = result.data.metaobjectDefinitionDelete;
      
      if (userErrors && userErrors.length > 0) {
        return res.status(400).json({
          code: 400,
          msg: 'Shopify GraphQL errors',
          data: null,
          userErrors
        });
      }

      return _res['200'](res, {
        message: 'Metaobject definition deleted successfully',
        data: { deletedId }
      });
    } else {
      return _res['500'](res, 'api.common.unknown_error', {
        error: 'Failed to delete metaobject definition'
      });
    }
  } catch (error) {
    console.error('Error deleting metaobject definition:', error);
    return res.status(500).json({
      code: 500,
      msg: 'Internal server error',
      data: null,
      error: error.message
    });
  }
};

module.exports = {
  createMetaobjectService,
  updateMetaobjectService,
  deleteMetaobjectService,
  getMetaobjectService,
  getMetaobjectTypeService,
  getMetaobjectsService,
  getMetaobjectTypesService,
  createMetaobjectDefinitionService,
  getMetaobjectDefinitionService,
  getMetaobjectDefinitionsService,
  deleteMetaobjectDefinitionService
};
