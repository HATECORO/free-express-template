## mongoosejs
地址（https://mongoosejs.com/docs/guide.html）


> note

1.npm install dotenv-cli --globle

2.node 16 +

3.npm install pm2 --globle

4.install mongodb
5.npm install pm2 -g


// all promise
- user.save()

User.find()

// Update
- User.updateOne({ _id: '123' }, { age: 30 })


// Delete
- User.deleteOne({ _id: '123' })

## SQL查询管理

项目使用模块化SQL查询管理，每个模块管理自己的SQL语句：

- **Shopify模块** (`modules/shopify/models/sqlQueries.js`)：
  - PostgreSQL查询：`postgres.shopify.*`
  - GraphQL查询：`graphql.shopify.*`

- **Request2B模块** (`modules/request2b/models/sqlQueries.js`)：
  - MySQL查询：`mysql.request.*`

使用示例：

```javascript
// 导入模块内的SQL查询
const { postgres, graphql } = require('../models/sqlQueries');

// 使用MySQL查询
const results = await dbManager.queryMysql(mysql.request.getAllRequests);

// 使用PostgreSQL查询
const pgResults = await queryPg(postgres.shopify.getOrderTrackByTrackingNo, [trackingNo]);
```

## 统一错误处理和国际化

项目实现了统一的错误处理和国际化响应机制，简化了API开发流程：

### 错误处理

所有API错误通过统一的中间件处理，支持：

- 标准化的错误响应格式
- 自动记录错误日志
- 国际化错误消息

```javascript
// 在控制器中使用
try {
  // 业务逻辑
} catch (error) {
  // 可以自定义错误属性
  error.msgKey = 'api.common.error';
  error.status = 500;
  next(error); // 传递给错误处理中间件
}
```

### 参数验证

提供了简单的参数验证中间件：

```javascript
// 在控制器中使用
exports.myApiEndpoint = [
  // 验证必需的参数
  _valid({ requiredParams: ['param1', 'param2'] }),
  
  // 处理函数
  async (req, res, next) => {
    // 业务逻辑
  }
];
```

### 响应格式化

统一的响应格式化函数提供了基于HTTP状态码的方法：

```javascript
// 成功响应 (200)
return _res['200'](res, data);
// 或者带自定义消息
return _res['200'](res, data, 'api.custom.success_message');

// 创建成功响应 (201)
return _res['201'](res, newData);

// 未找到响应 (使用200状态码，但返回not_found消息)
return _res['200'](res, [], 'api.common.not_found');

// 参数错误响应 (400)
return _res['400'](res);
// 或者带自定义消息
return _res['400'](res, 'api.custom.invalid_params');

// 未授权响应 (401)
return _res['401'](res);

// 禁止访问响应 (403)
return _res['403'](res);

// 资源不存在响应 (404)
return _res['404'](res);
// 或者带自定义消息
return _res['404'](res, 'api.custom.resource_not_found');

// 服务器错误响应 (500)
return _res['500'](res);
// 或者带错误详情
return _res['500'](res, 'api.common.error', {}, errorDetails);

// 系统繁忙响应 (503)
return _res['503'](res);
// 或者带错误详情
return _res['503'](res, 'api.common.system_busy', {}, errorDetails);

// 自定义响应
return _res.custom({
  res,
  code: 418,
  data: null,
  msgKey: 'api.common.teapot',
  params: { reason: 'I am a teapot' }
});
```

### 国际化

所有API响应消息都支持国际化：

- 消息定义在 `lang/*.json` 文件中
- 默认使用英语，可通过URL参数指定语言：`?lang=zh`、`?lang=de`、`?lang=ja`
- 支持参数替换

```javascript
// 获取翻译文本
req.t('api.common.success');
```

