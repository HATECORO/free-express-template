const { RequiredParams } = require('@utils/decorators');
const { getTrackingAndOrderDetailByTrackingNo: getTrackingAndOrderDetailByTrackingNoService } = require('../services');

// Controller decorator
const getTrackingAndOrderDetailByTrackingNoController = RequiredParams(['trackingNo', 'storeName'])(getTrackingAndOrderDetailByTrackingNoService);

module.exports = getTrackingAndOrderDetailByTrackingNoController;
