const { Controller } = require('@utils/decorators');
const { demo } = require('../services');

// Controller decorator
const DemoController = Controller({
  requiredParams: ['demo']
})(demo);

module.exports = DemoController;
