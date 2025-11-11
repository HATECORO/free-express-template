/**
 * Shopify模块控制器统一导出
 */

const trackController = require('./getOrderTrackByTrackingNoController');
const orderDetailsByNameAndEmailController = require('./getOrderDetailsByNameAndEmailController');
const trackingAndOrderDetailController = require('./getTrackingAndOrderDetailByTrackingNoController');
const trackingAndOrderDetailFromBCController = require('./getTrackingAndOrderDetailByTrackingNoFromBCController');
const orderDetailsByNameAndEmailFromBCController = require('./getOrderDetailsByNameAndEmailFromBCController');
const orderDetailsByOrderIdController = require('./getOrderDetailsByOrderIdController');
const productByIdOrSkuController = require('./getProductByIdOrSkuController');
const metafieldController = require('./metafieldController');

module.exports = {
  track: trackController,
  orderByNameEmail: orderDetailsByNameAndEmailController,
  trackingAndOrder: trackingAndOrderDetailController,
  trackingAndOrderBC: trackingAndOrderDetailFromBCController,
  orderByNameEmailBC: orderDetailsByNameAndEmailFromBCController,
  orderById: orderDetailsByOrderIdController,
  productByIdOrSku: productByIdOrSkuController,
  // 元字段相关控制器
  setMetafields: metafieldController.setMetafields,
  deleteMetafields: metafieldController.deleteMetafields,
  getShopMetafields: metafieldController.getShopMetafields,
  getProductMetafields: metafieldController.getProductMetafields,
  getCollectionMetafields: metafieldController.getCollectionMetafields,
  getCustomerMetafields: metafieldController.getCustomerMetafields
}; 