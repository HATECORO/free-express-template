const { RequiredParams } = require('@utils/decorators');
const { getOrderDetailsByOrderId: getOrderDetailsByOrderIdService } = require('../services');

// Controller decorator
const getOrderDetailsByOrderIdController = RequiredParams(['orderId', 'storeName'])(getOrderDetailsByOrderIdService);

module.exports = getOrderDetailsByOrderIdController;
