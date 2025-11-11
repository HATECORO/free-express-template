/**
 * Request2B模块控制器统一导出
 */

const DemoController = require('./demoController');
const SubscriptController = require('./subscriptController');
const ProductBundleCreateController = require('./productBundleCreateController');
const MetafieldsController = require('./metafieldsController');
const MetaobjectsController = require('./metaobjectsController');
const FulfillmentNotificationsController = require('./fulfillmentNotificationsController');
const IpLocationController = require('./ipLocationController');

module.exports = {
  DemoController,
  SubscriptController,
  ProductBundleCreateController,
  ...MetafieldsController,
  ...MetaobjectsController,
  FulfillmentNotificationsController,
  IpLocationController
}; 