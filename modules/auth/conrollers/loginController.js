const { _res } = require('@middleware/errorHandler');
const { login } = require('../services');

/**
 * 用户登录控制器
 */
const loginController = async (req, res, next) => {
  try {
    const { username, password } = req.body;

    // 参数验证
    if (!username || !password) {
      return _res['400'](res, 'api.auth.params_required', {
        field: 'username, password'
      });
    }

    // 获取客户端IP
    const ip = req.ip || req.connection.remoteAddress || req.headers['x-forwarded-for'] || 'unknown';

    const result = await login({
      username: username.trim(),
      password,
      ip
    });

    // 设置token到响应头（可选，也可以只返回在body中）
    res.setHeader('x-token', result.token);
    
    // 将 token 设置到 cookie，供服务端渲染使用
    // 设置 httpOnly: false 以便前端 JavaScript 也能访问（如果需要）
    // 设置 secure: true 在生产环境使用 HTTPS
    const isProduction = process.env.NODE_ENV === 'production';
    res.cookie('auth_token', result.token, {
      httpOnly: false, // 允许前端 JavaScript 访问
      secure: isProduction, // 生产环境使用 HTTPS
      sameSite: 'lax', // CSRF 保护
      maxAge: 7 * 24 * 60 * 60 * 1000 // 7 天
    });

    return _res['200'](res, {
      user: result.user,
      token: result.token
    }, 'api.auth.login_success');
  } catch (error) {
    console.error('Login error:', error);
    
    // 处理已知错误
    if (error.message.includes('Invalid username or password')) {
      return _res['401'](res, 'api.auth.invalid_credentials', {
        message: error.message
      });
    }
    
    if (error.message.includes('locked')) {
      return _res['403'](res, 'api.auth.account_locked', {
        message: error.message
      });
    }
    
    if (error.message.includes('banned')) {
      return _res['403'](res, 'api.auth.account_banned', {
        message: error.message
      });
    }

    next(error);
  }
};

module.exports = loginController;

