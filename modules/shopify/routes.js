const express = require('express');
const router = express.Router();
const controllers = require('./conrollers');

// Shopify 路由定义
router.get('/track', controllers.track);
router.get('/order-track-detail', controllers.trackingAndOrder);
router.get('/order', controllers.orderByNameEmail);
router.get('/order-by-id', controllers.orderById);
router.get('/product', controllers.productByIdOrSku);

// Shopify 元字段路由定义
router.post('/metafields/set', controllers.setMetafields);
router.delete('/metafields/delete', controllers.deleteMetafields);
router.get('/metafields/shop', controllers.getShopMetafields);
router.get('/metafields/product', controllers.getProductMetafields);
router.get('/metafields/collection', controllers.getCollectionMetafields);
router.get('/metafields/customer', controllers.getCustomerMetafields);

// BigCommerce 路由定义
router.get('/order-track-detail-bc', controllers.trackingAndOrderBC);
router.get('/order-bc', controllers.orderByNameEmailBC);

module.exports = router;