const express = require('express');
const router = express.Router();
const controllers = require('./conrollers');

// Metafields 路由
router.post('/metafields/create', controllers.CreateMetafieldController);
router.put('/metafields/update', controllers.UpdateMetafieldController);
router.delete('/metafields/delete', controllers.DeleteMetafieldController);
router.get('/metafields/get', controllers.GetMetafieldController);
router.get('/metafields/list', controllers.GetMetafieldsController);

// Metaobjects 路由
router.post('/metaobjects/create', controllers.CreateMetaobjectController);
router.put('/metaobjects/update', controllers.UpdateMetaobjectController);
router.delete('/metaobjects/delete', controllers.DeleteMetaobjectController);
router.get('/metaobjects/get', controllers.GetMetaobjectController);
router.get('/metaobjects/type', controllers.GetMetaobjectTypeController);
router.get('/metaobjects/list', controllers.GetMetaobjectsController);
router.get('/metaobjects/types', controllers.GetMetaobjectTypesController);

// Metaobject 定义相关路由
router.post('/metaobject-definitions/create', controllers.CreateMetaobjectDefinitionController);
router.get('/metaobject-definitions/:id', controllers.GetMetaobjectDefinitionController);
router.get('/metaobject-definitions', controllers.GetMetaobjectDefinitionsController);
router.delete('/metaobject-definitions/delete', controllers.DeleteMetaobjectDefinitionController);

// 发货通知路由
router.post('/fulfillment-notifications/event', controllers.FulfillmentNotificationsController.createFulfillmentEvent);
router.put('/fulfillment-notifications/tracking', controllers.FulfillmentNotificationsController.updateFulfillmentTrackingInfo);
router.get('/fulfillment-notifications/fulfillment', controllers.FulfillmentNotificationsController.getFulfillment);
router.get('/fulfillment-notifications/order-fulfillments', controllers.FulfillmentNotificationsController.getOrderFulfillments);

// IP位置信息路由
router.get('/ip-location', controllers.IpLocationController);

// 现有路由
router.get('/demo2', controllers.DemoController);
router.get('/subscript', controllers.SubscriptController);
router.post('/product-bundle-create', controllers.ProductBundleCreateController);

module.exports = router;
