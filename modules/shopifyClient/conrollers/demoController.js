const { Controller } = require('@/utils/decorators');
const { demo } = require('../services');

// Controller decorator
const DemoController = Controller({
  requiredParams: ['storeName']
})(demo);

module.exports = DemoController;
