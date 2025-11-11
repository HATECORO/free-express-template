const { Controller, RequiredParams } = require('@utils/decorators');
const services = require('../services');

module.exports = Controller({
  requiredParams: ['email', 'prizeId', 'storeName', 'activity'],
  source: 'body'
})(services.claimPrize);

