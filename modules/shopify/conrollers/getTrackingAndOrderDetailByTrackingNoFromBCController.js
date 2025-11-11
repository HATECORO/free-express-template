
const { RequiredParams } = require('@utils/decorators');
const { getTrackingAndOrderDetailByTrackingNoFromBC: getTrackingAndOrderDetailByTrackingNoFromBCService } = require('../services');

// Controller decorator
const getTrackingAndOrderDetailByTrackingNoFromBCController = RequiredParams(['trackingNo', 'storeName'])(getTrackingAndOrderDetailByTrackingNoFromBCService);

module.exports = getTrackingAndOrderDetailByTrackingNoFromBCController;
