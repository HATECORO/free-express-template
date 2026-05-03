const { Controller } = require('@utils/decorators');
const { demo } = require('../services');

// Controller decorator
const DemoController = Controller({
  requiredParams: ['demo'],
  source: 'body'
})(demo);

module.exports = DemoController;
