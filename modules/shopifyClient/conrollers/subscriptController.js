const { Controller } = require('@/utils/decorators');
const { subscript } = require('../services');

// Controller decorator
const SubscriptController = Controller({
  requiredParams: ['storeName','Email']
})(subscript);

module.exports = SubscriptController;
