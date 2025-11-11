# Shopify 发货通知 API 文档

## 概述

这个模块提供了触发Shopify客户通知的API接口，主要用于发送"Out for delivery"（已发货）和"Delivered"（已送达）通知。

## API 接口

### 1. 创建发货事件 - 触发客户通知

**接口地址：** `POST /api/shopify-client/fulfillment-notifications/event`

**功能：** 创建发货事件，当状态为 `OUT_FOR_DELIVERY` 或 `DELIVERED` 时，Shopify会自动发送相应的客户通知。

**请求参数：**
```json
{
  "storeName": "US",  // 店铺名称，从storeConfig.js中获取
  "fulfillmentId": "gid://shopify/Fulfillment/123456789",  // 发货ID
  "status": "OUT_FOR_DELIVERY",  // 状态：OUT_FOR_DELIVERY 或 DELIVERED
  "message": "您的包裹正在派送中",  // 可选，自定义消息
  "happenedAt": "2024-01-15T10:30:00Z",  // 可选，事件发生时间，默认为当前时间
  "estimatedDeliveryAt": "2024-01-15T18:00:00Z",  // 可选，预计送达时间
  "address1": "123 Main St",  // 可选，地址信息
  "city": "New York",
  "province": "NY",
  "country": "US",
  "zip": "10001",
  "latitude": 40.7128,  // 可选，纬度
  "longitude": -74.0060  // 可选，经度
}
```

**支持的状态值：**
- `ATTEMPTED_DELIVERY` - 尝试送达
- `CONFIRMED` - 已确认
- `DELAYED` - 延迟
- `DELIVERED` - 已送达
- `FAILURE` - 失败
- `IN_TRANSIT` - 运输中
- `LABEL_PRINTED` - 标签已打印
- `LABEL_PURCHASED` - 标签已购买
- `OUT_FOR_DELIVERY` - 已发货
- `READY_FOR_PICKUP` - 准备取货

**响应示例：**
```json
{
  "success": true,
  "data": {
    "id": "gid://shopify/FulfillmentEvent/123456789",
    "status": "OUT_FOR_DELIVERY",
    "message": "您的包裹正在派送中",
    "happenedAt": "2024-01-15T10:30:00Z",
    "estimatedDeliveryAt": "2024-01-15T18:00:00Z"
  }
}
```

### 2. 更新发货跟踪信息

**接口地址：** `PUT /api/shopify-client/fulfillment-notifications/tracking`

**功能：** 更新发货的跟踪信息并通知客户。

**请求参数：**
```json
{
  "storeName": "US",
  "fulfillmentId": "gid://shopify/Fulfillment/123456789",
  "notifyCustomer": true,  // 是否通知客户，默认为true
  "company": "UPS",  // 快递公司
  "number": "1Z999AA1234567890",  // 跟踪号
  "url": "https://www.ups.com/track?trackingNumber=1Z999AA1234567890"  // 可选，跟踪链接
}
```

**响应示例：**
```json
{
  "success": true,
  "data": {
    "id": "gid://shopify/Fulfillment/123456789",
    "status": "SUCCESS",
    "displayStatus": "IN_TRANSIT",
    "trackingInfo": [
      {
        "company": "UPS",
        "number": "1Z999AA1234567890",
        "url": "https://www.ups.com/track?trackingNumber=1Z999AA1234567890"
      }
    ]
  }
}
```

### 3. 获取发货信息

**接口地址：** `GET /api/shopify-client/fulfillment-notifications/fulfillment`

**功能：** 根据发货ID获取发货信息。

**请求参数：**
- `storeName` - 店铺名称
- `fulfillmentId` - 发货ID

**响应示例：**
```json
{
  "success": true,
  "data": {
    "id": "gid://shopify/Fulfillment/123456789",
    "status": "SUCCESS",
    "displayStatus": "IN_TRANSIT",
    "trackingInfo": [
      {
        "company": "UPS",
        "number": "1Z999AA1234567890",
        "url": "https://www.ups.com/track?trackingNumber=1Z999AA1234567890"
      }
    ],
    "order": {
      "id": "gid://shopify/Order/987654321",
      "name": "#1001",
      "email": "customer@example.com"
    }
  }
}
```

### 4. 获取订单的所有发货信息

**接口地址：** `GET /api/shopify-client/fulfillment-notifications/order-fulfillments`

**功能：** 根据订单ID获取该订单的所有发货信息。

**请求参数：**
- `storeName` - 店铺名称
- `orderId` - 订单ID

**响应示例：**
```json
{
  "success": true,
  "data": {
    "id": "gid://shopify/Order/987654321",
    "name": "#1001",
    "email": "customer@example.com",
    "fulfillments": [
      {
        "id": "gid://shopify/Fulfillment/123456789",
        "status": "SUCCESS",
        "displayStatus": "IN_TRANSIT",
        "trackingInfo": [
          {
            "company": "UPS",
            "number": "1Z999AA1234567890",
            "url": "https://www.ups.com/track?trackingNumber=1Z999AA1234567890"
          }
        ]
      }
    ]
  }
}
```

## 使用示例

### 触发"Out for delivery"通知

```bash
curl -X POST http://localhost:3000/api/shopify-client/fulfillment-notifications/event \
  -H "Content-Type: application/json" \
  -d '{
    "storeName": "US",
    "fulfillmentId": "gid://shopify/Fulfillment/123456789",
    "status": "OUT_FOR_DELIVERY",
    "message": "您的包裹正在派送中，预计今天下午送达",
    "estimatedDeliveryAt": "2024-01-15T18:00:00Z"
  }'
```

### 触发"Delivered"通知

```bash
curl -X POST http://localhost:3000/api/shopify-client/fulfillment-notifications/event \
  -H "Content-Type: application/json" \
  -d '{
    "storeName": "US",
    "fulfillmentId": "gid://shopify/Fulfillment/123456789",
    "status": "DELIVERED",
    "message": "您的包裹已成功送达",
    "happenedAt": "2024-01-15T16:30:00Z"
  }'
```

### 更新跟踪信息并通知客户

```bash
curl -X PUT http://localhost:3000/api/shopify-client/fulfillment-notifications/tracking \
  -H "Content-Type: application/json" \
  -d '{
    "storeName": "US",
    "fulfillmentId": "gid://shopify/Fulfillment/123456789",
    "notifyCustomer": true,
    "company": "UPS",
    "number": "1Z999AA1234567890",
    "url": "https://www.ups.com/track?trackingNumber=1Z999AA1234567890"
  }'
```

## 注意事项

1. **店铺配置：** 确保在 `utils/storeConfig.js` 中正确配置了店铺信息
2. **权限要求：** 需要相应的Shopify API权限（`write_fulfillments` 等）
3. **发货ID格式：** 发货ID必须是Shopify的全局ID格式，如 `gid://shopify/Fulfillment/123456789`
4. **时间格式：** 时间参数需要使用ISO 8601格式
5. **客户通知：** 当状态为 `OUT_FOR_DELIVERY` 或 `DELIVERED` 时，Shopify会自动发送客户通知

## 错误处理

所有接口都会返回统一的错误格式：

```json
{
  "success": false,
  "error": "错误描述",
  "userErrors": [
    {
      "field": "字段名",
      "message": "具体错误信息"
    }
  ]
}
```

常见错误：
- `400` - 参数错误或验证失败
- `500` - 服务器内部错误
- Shopify API错误会包含在 `userErrors` 中


实际例子

- curl -X POST http://localhost:3000/api/shopify-client/fulfillment-notifications/event \
  -H "Content-Type: application/json" \
  -d '{
    "storeName": "RenogyTest",
    "fulfillmentId": "gid://shopify/Fulfillment/5493506048054",
    "status": "OUT_FOR_DELIVERY",
    "message": "您的包裹正在派送中，预计今天送达"
  }'
- curl -X POST http://localhost:3000/api/shopify-client/fulfillment-notifications/event \
  -H "Content-Type: application/json" \
  -d '{
    "storeName": "RenogyTest",
    "fulfillmentId": "gid://shopify/Fulfillment/5493506048054",
    "status": "DELIVERED",
    "message": "您的包裹已成功送达，感谢您的购买！"
  }'