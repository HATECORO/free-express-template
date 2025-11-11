const { Controller } = require('@/utils/decorators');
const { productBundleCreate } = require('../services');

// Controller decorator
const ProductBundleCreateController = Controller()(productBundleCreate);

module.exports = ProductBundleCreateController; 