const { Controller } = require('@utils/decorators');
const services = require('../services');

module.exports = Controller({
  requiredParams: ['email', 'storeName'],
  source: 'body'
})(services.getGiftCardsByEmail);

