const { graphql } = require('../models/sqlQueries');
const { _res } = require('@middleware/errorHandler');

// 根据订单名称和邮箱查询订单详情
const getOrderDetailsByNameAndEmail = async (req, res, next) => {
  try {
    const { orderName, email, storeName } = req.query;
    
    // Get store configuration from request object
    const store = req._store.getStoreByName(storeName);

    if (!store) {
      return _res['400'](res);
    }
    
    // Use predefined GraphQL query and replace variables
    let query = graphql.shopify.getOrderDetailsByNameAndEmail
      .replace('{{orderName}}', orderName)
      .replace('{{email}}', email);
    
    // Send request to Shopify GraphQL API
    const response = await fetch(`https://${store.url}/admin/api/2025-04/graphql.json`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Access-Token': store.token
      },
      body: JSON.stringify({ query })
    });

    const result = await response.json();
    // Check for API returned errors
    if (result.errors) {
      return _res['503'](res, null, {}, result.errors);
    }
    
    const orders = result.data.orders.edges;
    
    if (!orders || orders.length <= 0) return _res['201'](res);

    const _data = orders[0].node;

    if (_data.email !== email && (_data.customer && _data.customer.email !== email)) return _res['201'](res);

    return _res['200'](res, orders[0].node);
  } catch (error) {
    console.error('Order details query error:', error);
    next(error);
  }
};

module.exports = getOrderDetailsByNameAndEmail;
