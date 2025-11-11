// 🚀 实际项目中的装饰器使用示例

const { Controller, RequiredParams, Simple } = require('@utils/decorators');

// 模拟服务函数
const getUserService = (req, res) => res.json({ user: 'data' });
const getAllUsersService = (req, res) => res.json({ users: [] });
const createUserService = (req, res) => res.json({ created: true });
const healthCheckService = (req, res) => res.json({ status: 'ok' });

// 📝 场景1: 需要验证必填参数 - 使用 RequiredParams
// ✅ 推荐: 最简洁的写法
const getUserController = RequiredParams(['userId'])(getUserService);
const getOrderController = RequiredParams(['orderId', 'storeName'])(getUserService);

// 🚀 场景2: 无参数验证 - 使用 Simple  
// ✅ 推荐: 获取所有数据、健康检查等
const getAllUsersController = Simple(getAllUsersService);
const healthCheckController = Simple(healthCheckService);

// 🔧 场景3: 复杂验证或未来扩展 - 使用 Controller
// ✅ 推荐: 创建、更新操作，或需要多种验证
const createUserController = Controller({
  requiredParams: ['name', 'email']
  // 未来可以扩展:
  // bodySchema: createUserSchema,
  // roles: ['admin'],
  // rateLimit: true
})(createUserService);

// 🎯 等效写法对比 (选择你喜欢的风格)

// 风格A: 专用装饰器 (推荐 - 语义更清晰)
const exampleA1 = RequiredParams(['id'])(getUserService);      // 有参数验证
const exampleA2 = Simple(healthCheckService);                  // 无参数验证

// 风格B: 统一使用 Controller (也很好 - 风格一致)
const exampleB1 = Controller({ requiredParams: ['id'] })(getUserService);  // 有参数验证
const exampleB2 = Controller()(healthCheckService);                        // 无参数验证

// 📊 项目中的实际使用统计建议:
// - RequiredParams: 70% (大多数API都需要参数验证)
// - Simple: 20% (健康检查、获取列表等)  
// - Controller: 10% (复杂业务逻辑)

module.exports = {
  // 推荐的写法
  recommended: {
    withParams: RequiredParams(['id'])(getUserService),
    withoutParams: Simple(healthCheckService),
    complex: Controller({ requiredParams: ['data'] })(createUserService)
  },
  
  // 统一风格的写法
  consistent: {
    withParams: Controller({ requiredParams: ['id'] })(getUserService),
    withoutParams: Controller()(healthCheckService),
    complex: Controller({ requiredParams: ['data'] })(createUserService)
  }
}; 