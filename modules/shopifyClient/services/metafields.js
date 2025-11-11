const { _res } = require('@middleware/errorHandler');
const { metafields } = require('../models');
const { _fetch } = require('@utils/_fetch');

// 创建 Metafield 服务
const createMetafieldService = async (req, res, next) => {
  try {
    const { storeName, ownerId, namespace, key, value, type } = req.body;

    const store = req._store.getStoreByName(storeName);

    if (!ownerId || !namespace || !key || value === undefined || value === null || !type) {
      return _res['400'](res, 'api.common.invalid_params', {
        params: 'ownerId, namespace, key, value, type'
      });
    }

    const variables = {
      input: {
        ownerId,
        namespace,
        key,
        value,
        type
      }
    };

    const result = await _fetch({
      store,
      query: metafields.createMetafield,
      variables
    });

    if (result.data.metafieldCreate.userErrors && result.data.metafieldCreate.userErrors.length > 0) {
      return _res['400'](res, {
        error: 'Metafield creation failed',
        userErrors: result.data.metafieldCreate.userErrors
      });
    }

    return _res['200'](res, result.data.metafieldCreate.metafield);
  } catch (error) {
    console.log('CreateMetafield Error:', error);
    next(error);
  }
};

// 更新 Metafield 服务
const updateMetafieldService = async (req, res, next) => {
  try {
    const { storeName, id, namespace, key, value, type } = req.body;

    const store = req._store.getStoreByName(storeName);

    if (!id || !namespace || !key || value === undefined || value === null || !type) {
      return _res['400'](res, 'api.common.invalid_params', {
        params: 'id, namespace, key, value, type'
      });
    }

    const variables = {
      input: {
        id,
        namespace,
        key,
        value,
        type
      }
    };

    const result = await _fetch({
      store,
      query: metafields.updateMetafield,
      variables
    });

    if (result.data.metafieldUpdate.userErrors && result.data.metafieldUpdate.userErrors.length > 0) {
      return _res['400'](res, {
        error: 'Metafield update failed',
        userErrors: result.data.metafieldUpdate.userErrors
      });
    }

    return _res['200'](res, result.data.metafieldUpdate.metafield);
  } catch (error) {
    console.log('UpdateMetafield Error:', error);
    next(error);
  }
};

// 删除 Metafield 服务
const deleteMetafieldService = async (req, res, next) => {
  try {
    const { storeName, id } = req.body;

    const store = req._store.getStoreByName(storeName);

    if (!id) {
      return _res['400'](res, 'api.common.invalid_params', {
        params: 'id'
      });
    }

    const variables = {
      input: {
        id
      }
    };

    const result = await _fetch({
      store,
      query: metafields.deleteMetafield,
      variables
    });

    if (result.data.metafieldDelete.userErrors && result.data.metafieldDelete.userErrors.length > 0) {
      return _res['400'](res, {
        error: 'Metafield deletion failed',
        userErrors: result.data.metafieldDelete.userErrors
      });
    }

    return _res['200'](res, {
      message: 'Metafield deleted successfully',
      deletedId: result.data.metafieldDelete.deletedMetafieldId
    });
  } catch (error) {
    console.log('DeleteMetafield Error:', error);
    next(error);
  }
};

// 获取 Metafield 服务
const getMetafieldService = async (req, res, next) => {
  try {
    const { storeName, ownerId, namespace, key } = req.query;

    const store = req._store.getStoreByName(storeName);

    if (!ownerId || !namespace || !key) {
      return _res['400'](res, 'api.common.invalid_params', {
        params: 'ownerId, namespace, key'
      });
    }

    const variables = { ownerId, namespace, key };

    const result = await _fetch({
      store,
      query: metafields.getMetafield,
      variables
    });

    return _res['200'](res, result.data.metafield);
  } catch (error) {
    console.log('GetMetafield Error:', error);
    next(error);
  }
};

// 获取所有 Metafields 服务
const getMetafieldsService = async (req, res, next) => {
  try {
    const { storeName, ownerId, namespace, first = 50, after } = req.query;

    const store = req._store.getStoreByName(storeName);

    if (!ownerId) {
      return _res['400'](res, 'api.common.invalid_params', {
        params: 'ownerId'
      });
    }

    const variables = { ownerId, first: parseInt(first) };
    if (namespace) variables.namespace = namespace;
    if (after) variables.after = after;

    const result = await _fetch({
      store,
      query: metafields.getMetafields,
      variables
    });

    return _res['200'](res, result.data.metafields);
  } catch (error) {
    console.log('GetMetafields Error:', error);
    next(error);
  }
};

module.exports = {
  createMetafieldService,
  updateMetafieldService,
  deleteMetafieldService,
  getMetafieldService,
  getMetafieldsService
};
