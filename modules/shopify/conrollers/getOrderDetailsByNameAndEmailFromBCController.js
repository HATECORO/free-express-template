
const { RequiredParams } = require('@utils/decorators');
const { getOrderDetailsByNameAndEmailFromBC: getOrderDetailsByNameAndEmailFromBCService } = require('../services');

// Controller decorator
const getOrderDetailsByNameAndEmailFromBCController = RequiredParams(['orderName', 'email', 'storeName'])(getOrderDetailsByNameAndEmailFromBCService);

module.exports = getOrderDetailsByNameAndEmailFromBCController;
