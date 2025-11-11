const queryProduct = require('./queryProduct');
const subscript = require('./subscript');
const updateCustomer = require('./updateCustomer');
const updateCustomerTags = require('./updateCustomerTags');
const getCustomerByEmail = require('./getCustomerByEmail');
const productBundleCreate = require('./productBundleCreate');
const metafields = require('./metafields');
const metaobjects = require('./metaobjects');
const fulfillmentNotifications = require('./fulfillmentNotifications');
const getGiftCardsByCustomer = require('./getGiftCardsByCustomer');

module.exports = {
  queryProduct,
  subscript,
  updateCustomer,
  updateCustomerTags,
  getCustomerByEmail,
  productBundleCreate,
  metafields,
  metaobjects,
  fulfillmentNotifications,
  getGiftCardsByCustomer
};