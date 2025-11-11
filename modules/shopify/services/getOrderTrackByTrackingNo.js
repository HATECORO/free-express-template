const { queryPg } = require('@/DBhelper/dbManager');
const { postgres } = require('../models/sqlQueries');
const { _res } = require('@middleware/errorHandler');

// 简化的服务函数，只处理业务逻辑
const getOrderTrackByTrackingNo = async (req, res, next) => {
  try {
    const { trackingNo } = req.query;
    // Query PostgreSQL database for order tracking information
    const orderTracks = await queryPg(
      postgres.shopify.getOrderTrackByTrackingNo,
      [trackingNo]
    );
    
    if (orderTracks && orderTracks.length > 0) {
      return _res['200'](res, orderTracks);
    } else {
      return _res['201'](res);
    }
  } catch (error) {
    console.error('Order tracking query error:', error);
    next(error);
  }
};

module.exports = getOrderTrackByTrackingNo;


