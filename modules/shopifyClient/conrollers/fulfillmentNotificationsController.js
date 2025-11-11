const fulfillmentNotificationsService = require('../services/fulfillmentNotifications');

/**
 * 发货通知控制器
 */
class FulfillmentNotificationsController {
  
  /**
   * 创建发货事件 - 触发"Out for delivery"或"Delivered"通知
   * POST /api/shopify-client/fulfillment-notifications/event
   */
  static async createFulfillmentEvent(req, res, next) {
    return await fulfillmentNotificationsService.createFulfillmentEventService(req, res, next);
  }

  /**
   * 更新发货跟踪信息并通知客户
   * PUT /api/shopify-client/fulfillment-notifications/tracking
   */
  static async updateFulfillmentTrackingInfo(req, res, next) {
    return await fulfillmentNotificationsService.updateFulfillmentTrackingInfoService(req, res, next);
  }

  /**
   * 获取发货信息
   * GET /api/shopify-client/fulfillment-notifications/fulfillment
   */
  static async getFulfillment(req, res, next) {
    return await fulfillmentNotificationsService.getFulfillmentService(req, res, next);
  }

  /**
   * 获取订单的所有发货信息
   * GET /api/shopify-client/fulfillment-notifications/order-fulfillments
   */
  static async getOrderFulfillments(req, res, next) {
    return await fulfillmentNotificationsService.getOrderFulfillmentsService(req, res, next);
  }
}

module.exports = FulfillmentNotificationsController;
