const { verifyToken } = require('../utils/jwtUtils');
const { _res } = require('./errorHandler');

/**
 * 认证中间件
 * 验证JWT token并将用户信息添加到req.user
 */
const authMiddleware = (req, res, next) => {
  try {
    // 从header中获取token（支持x-token和Authorization Bearer两种方式）
    const token = req.headers['x-token'] || 
                  (req.headers['authorization'] && req.headers['authorization'].replace('Bearer ', ''));
    
    if (!token) {
      return _res['401'](res, 'api.auth.no_token');
    }
    
    const decoded = verifyToken(token);
    if (!decoded) {
      return _res['401'](res, 'api.auth.invalid_token');
    }

    // 将用户信息添加到请求对象
    req.user = decoded;
    next();
  } catch (error) {
    console.error('Auth middleware error:', error);
    return _res['401'](res, 'api.auth.auth_failed');
  }
};

module.exports = authMiddleware; 