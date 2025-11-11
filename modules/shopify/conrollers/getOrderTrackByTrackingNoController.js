const { RequiredParams } = require('@utils/decorators');
const { getOrderTrackByTrackingNo: getOrderTrackService } = require('../services');

// Controller decorator
const trackController = RequiredParams(['trackingNo'])(getOrderTrackService);

module.exports = trackController; 