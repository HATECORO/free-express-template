// 🚀 NestJS 风格装饰器语法示例

const { 
  Controller, 
  RequiredParams, 
  Simple, 
  Get, 
  Post,
  ValidateBody 
} = require('@utils/decorators');

// 示例服务函数
const exampleService = (req, res) => res.json({ message: 'Hello World!' });

// ✨ 方法1: @Controller 装饰器 (类似 NestJS)
const controller1 = Controller({ 
  requiredParams: ['id', 'name'] 
})(exampleService);

// ✨ 方法2: @RequiredParams 装饰器 (最简洁的必填参数)
const controller2 = RequiredParams(['id', 'name'])(exampleService);

// ✨ 方法3: @Simple 装饰器 (无验证)
const controller3 = Simple(exampleService);

// ✨ 方法4: @Get 装饰器 (HTTP方法风格)
const controller4 = Get({ requiredParams: ['id'] })(exampleService);

// ✨ 方法5: @Post 装饰器
const controller5 = Post({ requiredParams: ['data'] })(exampleService);

// ✨ 方法6: @ValidateBody 装饰器 (未来扩展)
// const controller6 = ValidateBody(bodySchema)(exampleService);

// 🎯 推荐使用顺序:
// 1. RequiredParams(['param1', 'param2']) - 最简洁
// 2. Controller({ requiredParams: ['param1'] }) - 最灵活
// 3. Simple() - 无参数验证

module.exports = {
  // 推荐的简洁写法
  simpleExample: Simple(exampleService),
  withParamsExample: RequiredParams(['id', 'name'])(exampleService),
  
  // 完整的 Controller 风格
  fullExample: Controller({ 
    requiredParams: ['id', 'name'],
    // 未来可以扩展更多选项
    // bodySchema: someSchema,
    // roles: ['admin'],
    // cache: true
  })(exampleService),
  
  // HTTP 方法风格
  getExample: Get({ requiredParams: ['id'] })(exampleService),
  postExample: Post({ requiredParams: ['data'] })(exampleService)
}; 