const { queryPg } = require('@/DBhelper/dbManager');
const { postgres, graphql } = require('../models/sqlQueries');
const { _res } = require('@middleware/errorHandler');

// 根据追踪号查询追踪信息和订单详情
const getTrackingAndOrderDetailByTrackingNo = async (req, res, next) => {
  try {
    const { trackingNo, storeName, noOrder } = req.query;

    // Get store configuration from request object
    const store = req._store.getStoreByName(storeName);
    if (!store) {
      return _res['400'](res);
    }

    const queryUrl = store.url ? store.url.split('.')[0] : '';
    const orderTracks = await queryPg(
      postgres.shopify.getOrderTrackByTrackingNo,
      [trackingNo, queryUrl]
    );

    if (!orderTracks || orderTracks.length <= 0) return _res['201'](res);

    const orderTrack = orderTracks[0];
    const orderId = orderTrack.orderId;

    if (noOrder) {
      return _res['200'](res, orderTrack);
    } 

    // Convert numeric ID to global ID format required by Shopify GraphQL
    const globalOrderId = `gid://shopify/Order/${orderId}`;

    // Use GraphQL to query order details
    let query = graphql.shopify.getOrderDetailsById
      .replace('{{orderId}}', globalOrderId);
    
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
    
    // Integrate order tracking information and order details
    const orderDetail = result.data.order;
    
    if (!orderDetail) return _res['201'](res);
    
    // Combine return data
    const responseData = {
      orderDetail,
      trackingInfo: {
        ...orderTrack,
        trackingNo
      }
    };
    
    return _res['200'](res, responseData);
  } catch (error) {
    console.error('Order tracking and details query error:', error);
    next(error);
  }
};

module.exports = getTrackingAndOrderDetailByTrackingNo;
