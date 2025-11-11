# 🚀 NestJS 风格装饰器使用指南

## 装饰器对比和使用场景

### 1. Controller vs RequiredParams vs Simple

#### 🎯 **Controller** - 完整的控制器装饰器
- **用途**: 最灵活的装饰器，支持所有配置选项
- **特点**: 可以设置多种验证规则和选项
- **语法**: `Controller({ ...options })(service)`

```javascript
const { Controller } = require('@utils/decorators');

// 完整的配置
const controller = Controller({ 
  requiredParams: ['id', 'name'],
  // 未来可扩展的选项:
  // bodySchema: someSchema,
  // roles: ['admin'],
  // cache: true,
  // timeout: 5000
})(service);

// 无验证的 Controller
const controller = Controller()(service);  // 等同于 Simple
```

#### ⚡ **RequiredParams** - 专门的参数验证装饰器
- **用途**: 只需要验证必填参数时使用
- **特点**: 最简洁的语法，专注于参数验证
- **语法**: `RequiredParams([...params])(service)`

```javascript
const { RequiredParams } = require('@utils/decorators');

// 只验证必填参数
const controller = RequiredParams(['trackingNo', 'storeName'])(service);

// 这实际上等同于:
// Controller({ requiredParams: ['trackingNo', 'storeName'] })(service)
```

#### 🎉 **Simple** - 无验证控制器装饰器
- **用途**: 不需要任何参数验证时使用
- **特点**: 最简洁，直接包装服务函数
- **语法**: `Simple(service)`

```javascript
const { Simple } = require('@utils/decorators');

// 无参数验证
const controller = Simple(service);

// 这等同于:
// Controller()(service)
// 或者 Controller({})(service)
```

## 使用场景对比

### 🔍 什么时候用哪个？

| 场景 | 推荐装饰器 | 示例 |
|------|------------|------|
| 需要验证必填参数 | `RequiredParams` | `RequiredParams(['id'])(service)` |
| 无参数验证 | `Simple` | `Simple(service)` |
| 需要复杂配置 | `Controller` | `Controller({...options})(service)` |
| 未来可能扩展验证 | `Controller` | `Controller({requiredParams: ['id']})(service)` |

### ✨ 实际代码示例

```javascript
// 1. 📝 需要验证参数 - 推荐 RequiredParams
const getOrderController = RequiredParams(['orderId', 'storeName'])(getOrderService);

// 2. 🚀 无参数验证 - 推荐 Simple  
const getAllOrdersController = Simple(getAllOrdersService);

// 3. 🔧 复杂验证 - 使用 Controller
const createOrderController = Controller({
  requiredParams: ['productId', 'quantity'],
  // bodySchema: orderSchema,
  // roles: ['user', 'admin']
})(createOrderService);

// 4. 🎯 等效写法对比
// 这三种写法完全等效:
const ctrl1 = RequiredParams(['id'])(service);
const ctrl2 = Controller({ requiredParams: ['id'] })(service);

// 这两种写法完全等效:
const ctrl3 = Simple(service);
const ctrl4 = Controller()(service);
```

## 内部实现原理

```javascript
// RequiredParams 实际上是 Controller 的语法糖
RequiredParams: (requiredParams) => (service) => 
  Controller({ requiredParams })(service),

// Simple 也是 Controller 的语法糖  
Simple: (service) => Controller()(service)
```

## 🎯 推荐使用策略

1. **大多数情况**: 使用 `RequiredParams` (最简洁)
2. **无验证**: 使用 `Simple` (最直观)
3. **复杂场景**: 使用 `Controller` (最灵活)

### 选择决策树:
```
需要参数验证? 
├── 是 → 只需要必填参数验证?
│   ├── 是 → RequiredParams(['param1', 'param2'])
│   └── 否 → Controller({ requiredParams: [...], ...其他选项 })
└── 否 → Simple(service)
``` 