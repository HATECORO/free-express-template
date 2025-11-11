const { graphql } = require('../models/sqlQueries');
const { _res } = require('@middleware/errorHandler');

// 根据订单ID查询订单详情
const getOrderDetailsByOrderId = async (req, res, next) => {
  try {
    const { orderId, storeName } = req.query;
    
    // Get store configuration from request object
    const store = req._store.getStoreByName(storeName);

    if (!store) {
      return _res['400'](res);
    }
    
    // Convert numeric ID to global ID format if needed
    let globalOrderId = orderId;
    if (!orderId.startsWith('gid://shopify/Order/')) {
      globalOrderId = `gid://shopify/Order/${orderId}`;
    }
    
    // Use combined GraphQL query to get both order and store info
    let query = graphql.shopify.getOrderDetailsById
      .replace('{{orderId}}', globalOrderId);
    
    // Send single request to Shopify GraphQL API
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
    
    const orderDetail = result.data.order;
    const storeInfo = result.data.shop;
    
    if (!orderDetail) {
      return _res['201'](res);
    }

    // Return both order details and store info from single API call
    const responseData = {
      orderDetail,
      storeInfo
    };
    
    return _res['200'](res, responseData);
  } catch (error) {
    console.error('Order details by ID query error:', error);
    next(error);
  }
};

module.exports = getOrderDetailsByOrderId;
