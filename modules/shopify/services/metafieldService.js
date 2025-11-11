const { graphql } = require('../models/sqlQueries');
const { _res } = require('@middleware/errorHandler');

// 设置元字段（创建或更新）
const setMetafields = async (req, res, next) => {
  try {
    const { storeName, metafields } = req.body;
    
    // 验证必要参数
    if (!metafields || !Array.isArray(metafields) || metafields.length === 0) {
      return _res['400'](res, 'api.common.params_required', { params: 'metafields' });
    }
    
    // Get store configuration from request object
    const store = req._store.getStoreByName(storeName);
    if (!store) {
      return _res['400'](res, 'api.shopify.store_not_found');
    }
    
    // 构建GraphQL变量
    const variables = { metafields };
    
    // Send request to Shopify GraphQL API
    const response = await fetch(`https://${store.url}/admin/api/2025-04/graphql.json`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Access-Token': store.token
      },
      body: JSON.stringify({ 
        query: graphql.shopify.metafieldsSet,
        variables
      })
    });

    const result = await response.json();
    
    // Check for API returned errors
    if (result.errors) {
      console.error('Shopify GraphQL API errors:', result.errors);
      return _res['503'](res, 'api.common.system_busy', {}, result.errors);
    }
    
    const metafieldsSetResult = result.data.metafieldsSet;
    
    // Check for user errors from Shopify
    if (metafieldsSetResult.userErrors && metafieldsSetResult.userErrors.length > 0) {
      console.error('Shopify metafield user errors:', metafieldsSetResult.userErrors);
      return _res['400'](res, 'api.common.invalid_params', {}, metafieldsSetResult.userErrors);
    }
    
    // Return success response with metafield data
    const responseData = {
      metafields: metafieldsSetResult.metafields,
      operation: 'set',
      count: metafieldsSetResult.metafields.length
    };
    
    return _res['200'](res, responseData);
  } catch (error) {
    console.error('Metafield set error:', error);
    next(error);
  }
};

// 删除元字段
const deleteMetafields = async (req, res, next) => {
  try {
    const { storeName, metafields } = req.body;
    
    // 验证必要参数
    if (!metafields || !Array.isArray(metafields) || metafields.length === 0) {
      return _res['400'](res, 'api.common.params_required', { params: 'metafields' });
    }
    
    // Get store configuration from request object
    const store = req._store.getStoreByName(storeName);
    if (!store) {
      return _res['400'](res, 'api.shopify.store_not_found');
    }
    
    // 构建GraphQL变量
    const variables = { metafields };
    
    // Send request to Shopify GraphQL API
    const response = await fetch(`https://${store.url}/admin/api/2025-04/graphql.json`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Access-Token': store.token
      },
      body: JSON.stringify({ 
        query: graphql.shopify.metafieldsDelete,
        variables
      })
    });

    const result = await response.json();
    
    // Check for API returned errors
    if (result.errors) {
      console.error('Shopify GraphQL API errors:', result.errors);
      return _res['503'](res, 'api.common.system_busy', {}, result.errors);
    }
    
    const deleteResult = result.data.metafieldsDelete;
    
    // Check for user errors from Shopify
    if (deleteResult.userErrors && deleteResult.userErrors.length > 0) {
      console.error('Shopify metafield delete errors:', deleteResult.userErrors);
      return _res['400'](res, 'api.common.invalid_params', {}, deleteResult.userErrors);
    }
    
    // Return success response
    const responseData = {
      deletedMetafields: deleteResult.deletedMetafields,
      operation: 'delete',
      count: deleteResult.deletedMetafields.length
    };
    
    return _res['200'](res, responseData);
  } catch (error) {
    console.error('Delete metafield error:', error);
    next(error);
  }
};

// 查询Shop元字段
const getShopMetafields = async (req, res, next) => {
  try {
    const { storeName, namespace, keys, first = 50 } = req.query;
    
    // Get store configuration from request object
    const store = req._store.getStoreByName(storeName);
    if (!store) {
      return _res['400'](res, 'api.shopify.store_not_found');
    }
    
    let query, variables;
    
    // 根据是否有keys参数选择不同的查询
    if (keys) {
      const keyArray = Array.isArray(keys) ? keys : keys.split(',');
      query = graphql.shopify.getShopMetafieldsByKeys;
      variables = {
        keys: keyArray,
        first: parseInt(first)
      };
    } else {
      query = graphql.shopify.getShopMetafields;
      variables = {
        namespace: namespace || null,
        first: parseInt(first)
      };
    }
    
    // Send request to Shopify GraphQL API
    const response = await fetch(`https://${store.url}/admin/api/2025-04/graphql.json`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Access-Token': store.token
      },
      body: JSON.stringify({ 
        query,
        variables
      })
    });

    const result = await response.json();
    
    // Check for API returned errors
    if (result.errors) {
      console.error('Shopify GraphQL API errors:', result.errors);
      return _res['503'](res, 'api.common.system_busy', {}, result.errors);
    }
    
    const shop = result.data.shop;
    const metafields = shop.metafields ? shop.metafields.edges.map(edge => edge.node) : [];
    
    // Return success response with metafields data
    const responseData = {
      shop: {
        id: shop.id,
        name: shop.name
      },
      metafields,
      totalCount: metafields.length
    };
    
    return _res['200'](res, responseData);
  } catch (error) {
    console.error('Get shop metafields error:', error);
    next(error);
  }
};

// 查询Product元字段
const getProductMetafields = async (req, res, next) => {
  try {
    const { storeName, productId, namespace, keys, first = 50 } = req.query;
    
    // 验证必要参数
    if (!productId) {
      return _res['400'](res, 'api.common.params_required', { params: 'productId' });
    }
    
    // Get store configuration from request object
    const store = req._store.getStoreByName(storeName);
    if (!store) {
      return _res['400'](res, 'api.shopify.store_not_found');
    }
    
    const finalProductId = productId.startsWith('gid://shopify/Product/') ? productId : `gid://shopify/Product/${productId}`;
    let query, variables;
    
    // 根据是否有keys参数选择不同的查询
    if (keys) {
      const keyArray = Array.isArray(keys) ? keys : keys.split(',');
      query = graphql.shopify.getProductMetafieldsByKeys;
      variables = {
        productId: finalProductId,
        keys: keyArray,
        first: parseInt(first)
      };
    } else {
      query = graphql.shopify.getProductMetafields;
      variables = {
        productId: finalProductId,
        namespace: namespace || null,
        first: parseInt(first)
      };
    }
    
    // Send request to Shopify GraphQL API
    const response = await fetch(`https://${store.url}/admin/api/2025-04/graphql.json`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Access-Token': store.token
      },
      body: JSON.stringify({ 
        query,
        variables
      })
    });

    const result = await response.json();
    
    // Check for API returned errors
    if (result.errors) {
      console.error('Shopify GraphQL API errors:', result.errors);
      return _res['503'](res, 'api.common.system_busy', {}, result.errors);
    }
    
    const product = result.data.product;
    
    if (!product) {
      return _res['201'](res);
    }
    
    const metafields = product.metafields ? product.metafields.edges.map(edge => edge.node) : [];
    
    // Return success response with metafields data
    const responseData = {
      product: {
        id: product.id,
        title: product.title
      },
      metafields,
      totalCount: metafields.length
    };
    
    return _res['200'](res, responseData);
  } catch (error) {
    console.error('Get product metafields error:', error);
    next(error);
  }
};

// 查询Collection元字段
const getCollectionMetafields = async (req, res, next) => {
  try {
    const { storeName, collectionId, namespace, first = 50 } = req.query;
    
    // 验证必要参数
    if (!collectionId) {
      return _res['400'](res, 'api.common.params_required', { params: 'collectionId' });
    }
    
    // Get store configuration from request object
    const store = req._store.getStoreByName(storeName);
    if (!store) {
      return _res['400'](res, 'api.shopify.store_not_found');
    }
    
    // 构建GraphQL变量
    const variables = {
      collectionId: collectionId.startsWith('gid://shopify/Collection/') ? collectionId : `gid://shopify/Collection/${collectionId}`,
      namespace: namespace || null,
      first: parseInt(first)
    };
    
    // Send request to Shopify GraphQL API
    const response = await fetch(`https://${store.url}/admin/api/2025-04/graphql.json`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Access-Token': store.token
      },
      body: JSON.stringify({ 
        query: graphql.shopify.getCollectionMetafields,
        variables
      })
    });

    const result = await response.json();
    
    // Check for API returned errors
    if (result.errors) {
      console.error('Shopify GraphQL API errors:', result.errors);
      return _res['503'](res, 'api.common.system_busy', {}, result.errors);
    }
    
    const collection = result.data.collection;
    
    if (!collection) {
      return _res['201'](res);
    }
    
    const metafields = collection.metafields ? collection.metafields.edges.map(edge => edge.node) : [];
    
    // Return success response with metafields data
    const responseData = {
      collection: {
        id: collection.id,
        title: collection.title
      },
      metafields,
      totalCount: metafields.length
    };
    
    return _res['200'](res, responseData);
  } catch (error) {
    console.error('Get collection metafields error:', error);
    next(error);
  }
};

// 查询Customer元字段
const getCustomerMetafields = async (req, res, next) => {
  try {
    const { storeName, customerId, namespace, first = 50 } = req.query;
    
    // 验证必要参数
    if (!customerId) {
      return _res['400'](res, 'api.common.params_required', { params: 'customerId' });
    }
    
    // Get store configuration from request object
    const store = req._store.getStoreByName(storeName);
    if (!store) {
      return _res['400'](res, 'api.shopify.store_not_found');
    }
    
    // 构建GraphQL变量
    const variables = {
      customerId: customerId.startsWith('gid://shopify/Customer/') ? customerId : `gid://shopify/Customer/${customerId}`,
      namespace: namespace || null,
      first: parseInt(first)
    };
    
    // Send request to Shopify GraphQL API
    const response = await fetch(`https://${store.url}/admin/api/2025-04/graphql.json`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Access-Token': store.token
      },
      body: JSON.stringify({ 
        query: graphql.shopify.getCustomerMetafields,
        variables
      })
    });

    const result = await response.json();
    
    // Check for API returned errors
    if (result.errors) {
      console.error('Shopify GraphQL API errors:', result.errors);
      return _res['503'](res, 'api.common.system_busy', {}, result.errors);
    }
    
    const customer = result.data.customer;
    
    if (!customer) {
      return _res['201'](res);
    }
    
    const metafields = customer.metafields ? customer.metafields.edges.map(edge => edge.node) : [];
    
    // Return success response with metafields data
    const responseData = {
      customer: {
        id: customer.id,
        displayName: customer.displayName
      },
      metafields,
      totalCount: metafields.length
    };
    
    return _res['200'](res, responseData);
  } catch (error) {
    console.error('Get customer metafields error:', error);
    next(error);
  }
};

module.exports = {
  setMetafields,
  deleteMetafields,
  getShopMetafields,
  getProductMetafields,
  getCollectionMetafields,
  getCustomerMetafields
}; 