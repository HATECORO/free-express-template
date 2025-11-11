const { _res } = require('@middleware/errorHandler');
const { fulfillmentNotifications } = require('../models');
const { _fetch } = require('@utils/_fetch');

// 创建发货事件服务 - 触发"Out for delivery"或"Delivered"通知
const createFulfillmentEventService = async (req, res, next) => {
  try {
    const { 
      storeName, 
      fulfillmentId, 
      status, 
      message, 
      happenedAt, 
      estimatedDeliveryAt,
      address1,
      city,
      province,
      country,
      zip,
      latitude,
      longitude
    } = req.body;

    const store = req._store.getStoreByName(storeName);

    if (!fulfillmentId || !status) {
      return _res['400'](res, 'api.common.invalid_params', 'fulfillmentId, status');
    }

    // 验证状态值
    const validStatuses = [
      'ATTEMPTED_DELIVERY',
      'CONFIRMED', 
      'DELAYED',
      'DELIVERED',
      'FAILURE',
      'IN_TRANSIT',
      'LABEL_PRINTED',
      'LABEL_PURCHASED',
      'OUT_FOR_DELIVERY',
      'READY_FOR_PICKUP'
    ];

    if (!validStatuses.includes(status)) {
      return _res['400'](res, 'Invalid status. Valid statuses are: ' + validStatuses.join(', '));
    }

    const variables = {
      fulfillmentEvent: {
        fulfillmentId,
        status,
        message: message || `Package status updated to ${status}`,
        happenedAt: happenedAt || new Date().toISOString(),
        estimatedDeliveryAt,
        address1,
        city,
        province,
        country,
        zip,
        latitude,
        longitude
      }
    };

    const result = await _fetch({
      store,
      query: fulfillmentNotifications.createFulfillmentEvent,
      variables
    });

    if (result.data.fulfillmentEventCreate.userErrors && result.data.fulfillmentEventCreate.userErrors.length > 0) {
      return _res['400'](res, 'api.common.error', {}, {
        error: 'Fulfillment event creation failed',
        userErrors: result.data.fulfillmentEventCreate.userErrors
      });
    }

    return _res['200'](res, result.data.fulfillmentEventCreate.fulfillmentEvent);
  } catch (error) {
    console.log('CreateFulfillmentEvent Error:', error);
    next(error);
  }
};

// 更新发货跟踪信息服务
const updateFulfillmentTrackingInfoService = async (req, res, next) => {
  try {
    const { 
      storeName, 
      fulfillmentId, 
      notifyCustomer = true,
      company,
      number,
      url
    } = req.body;

    const store = req._store.getStoreByName(storeName);

    if (!fulfillmentId || !company || !number) {
      return _res['400'](res, 'api.common.invalid_params', 'fulfillmentId, company, number');
    }

    const variables = {
      fulfillmentId,
      notifyCustomer,
      trackingInfoInput: {
        company,
        number,
        url
      }
    };

    const result = await _fetch({
      store,
      query: fulfillmentNotifications.updateFulfillmentTrackingInfo,
      variables
    });

    if (result.data.fulfillmentTrackingInfoUpdate.userErrors && result.data.fulfillmentTrackingInfoUpdate.userErrors.length > 0) {
      return _res['400'](res, {
        error: 'Fulfillment tracking info update failed',
        userErrors: result.data.fulfillmentTrackingInfoUpdate.userErrors
      });
    }

    return _res['200'](res, result.data.fulfillmentTrackingInfoUpdate.fulfillment);
  } catch (error) {
    console.log('UpdateFulfillmentTrackingInfo Error:', error);
    next(error);
  }
};

// 获取发货信息服务
const getFulfillmentService = async (req, res, next) => {
  try {
    const { storeName, fulfillmentId } = req.query;

    const store = req._store.getStoreByName(storeName);

    if (!fulfillmentId) {
      return _res['400'](res, 'api.common.invalid_params', 'fulfillmentId');
    }

    const variables = { id: fulfillmentId };

    const result = await _fetch({
      store,
      query: fulfillmentNotifications.getFulfillment,
      variables
    });

    return _res['200'](res, result.data.fulfillment);
  } catch (error) {
    console.log('GetFulfillment Error:', error);
    next(error);
  }
};

// 获取订单发货信息服务
const getOrderFulfillmentsService = async (req, res, next) => {
  try {
    const { storeName, orderId } = req.query;

    const store = req._store.getStoreByName(storeName);

    if (!orderId) {
      return _res['400'](res, 'api.common.invalid_params', 'orderId');
    }

    const variables = { id: orderId };

    const result = await _fetch({
      store,
      query: fulfillmentNotifications.getOrderFulfillments,
      variables
    });

    return _res['200'](res, result.data.order);
  } catch (error) {
    console.log('GetOrderFulfillments Error:', error);
    next(error);
  }
};

module.exports = {
  createFulfillmentEventService,
  updateFulfillmentTrackingInfoService,
  getFulfillmentService,
  getOrderFulfillmentsService
};
