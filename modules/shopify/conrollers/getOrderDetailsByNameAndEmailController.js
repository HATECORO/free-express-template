const { Controller } = require('@utils/decorators');
const { getOrderDetailsByNameAndEmail: getOrderDetailsByNameAndEmailService } = require('../services');

// Controller decorator！
const getOrderDetailsByNameAndEmailController = Controller({ 
  requiredParams: ['orderName', 'email', 'storeName'] 
})(getOrderDetailsByNameAndEmailService);

module.exports = getOrderDetailsByNameAndEmailController;
