/**
 * Shopify发货通知相关GraphQL查询和变更
 */

// 创建发货事件 - 用于触发"Out for delivery"和"Delivered"通知
const createFulfillmentEvent = `
  mutation fulfillmentEventCreate($fulfillmentEvent: FulfillmentEventInput!) {
    fulfillmentEventCreate(fulfillmentEvent: $fulfillmentEvent) {
      fulfillmentEvent {
        id
        status
        message
        happenedAt
        estimatedDeliveryAt
      }
      userErrors {
        field
        message
      }
    }
  }
`;

// 更新发货跟踪信息 - 用于更新跟踪信息并通知客户
const updateFulfillmentTrackingInfo = `
  mutation fulfillmentTrackingInfoUpdate(
    $fulfillmentId: ID!
    $notifyCustomer: Boolean
    $trackingInfoInput: FulfillmentTrackingInput!
  ) {
    fulfillmentTrackingInfoUpdate(
      fulfillmentId: $fulfillmentId
      notifyCustomer: $notifyCustomer
      trackingInfoInput: $trackingInfoInput
    ) {
      fulfillment {
        id
        status
        displayStatus
        trackingInfo {
          company
          number
          url
        }
      }
      userErrors {
        field
        message
      }
    }
  }
`;

// 查询发货信息
const getFulfillment = `
  query getFulfillment($id: ID!) {
    fulfillment(id: $id) {
      id
      status
      displayStatus
      trackingInfo {
        company
        number
        url
      }
      order {
        id
        name
        email
      }
    }
  }
`;

// 查询订单的发货信息
const getOrderFulfillments = `
  query getOrderFulfillments($id: ID!) {
    order(id: $id) {
      id
      name
      email
      fulfillments {
        id
        status
        displayStatus
        trackingInfo {
          company
          number
          url
        }
      }
    }
  }
`;

module.exports = {
  createFulfillmentEvent,
  updateFulfillmentTrackingInfo,
  getFulfillment,
  getOrderFulfillments
};
