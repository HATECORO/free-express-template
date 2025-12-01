const { verifyToken } = require('../utils/jwtUtils');
const { _res } = require('./errorHandler');

/**
 * 认证中间件（强制认证）
 * 验证JWT token并将用户信息添加到req.user
 * 如果没有token或token无效，返回401错误（API）或重定向到登录页（页面路由）
 */
const authMiddleware = (req, res, next) => {
  try {
    // 从多个来源获取token：cookie、header（支持x-token和Authorization Bearer两种方式）
    const tokenFromCookie = req.cookies?.auth_token;
    const tokenFromHeader = req.headers['x-token'] || 
                          (req.headers['authorization'] && req.headers['authorization'].replace(/^Bearer\s+/i, ''));
    const token = tokenFromCookie || tokenFromHeader;
    
    if (!token) {
      // 如果是API请求，返回401错误
      if (req.path.startsWith('/api/')) {
        return _res['401'](res, 'api.auth.no_token');
      }
      // 如果是页面请求，重定向到登录页
      return res.redirect('/login?redirect=' + encodeURIComponent(req.originalUrl));
    }
    
    const decoded = verifyToken(token);
    if (!decoded) {
      // 如果是API请求，返回401错误
      if (req.path.startsWith('/api/')) {
        return _res['401'](res, 'api.auth.invalid_token');
      }
      // 如果是页面请求，重定向到登录页
      return res.redirect('/login?redirect=' + encodeURIComponent(req.originalUrl));
    }

    // 将用户信息添加到请求对象
    req.user = decoded;
    next();
  } catch (error) {
    console.error('Auth middleware error:', error);
    // 如果是API请求，返回401错误
    if (req.path.startsWith('/api/')) {
      return _res['401'](res, 'api.auth.auth_failed');
    }
    // 如果是页面请求，重定向到登录页
    return res.redirect('/login?redirect=' + encodeURIComponent(req.originalUrl));
  }
};

/**
 * 可选认证中间件
 * 如果有token，验证并设置req.user；如果没有token，继续执行（不报错）
 * 用于需要记录用户ID但不需要强制登录的场景
 */
const optionalAuthMiddleware = (req, res, next) => {
  try {
    // 从header中获取token（支持x-token和Authorization Bearer两种方式）
    const xToken = req.headers['x-token'];
    const authHeader = req.headers['authorization'];
    const token = xToken || (authHeader && authHeader.replace(/^Bearer\s+/i, ''));
    
    // 详细的调试日志
    console.log('[OptionalAuth] Request headers check:', {
      hasXToken: !!xToken,
      hasAuthHeader: !!authHeader,
      authHeaderValue: authHeader ? authHeader.substring(0, 20) + '...' : null,
      extractedToken: token ? token.substring(0, 20) + '...' : null
    });
    
    if (token) {
      console.log('[OptionalAuth] Token found in request headers, length:', token.length);
      const decoded = verifyToken(token);
      if (decoded) {
        // 将用户信息添加到请求对象
        req.user = decoded;
        console.log('[OptionalAuth] Token verified, user set:', { 
          id: decoded.id, 
          username: decoded.username,
          email: decoded.email 
        });
      } else {
        console.log('[OptionalAuth] Token invalid or expired');
      }
      // 如果token无效，不设置req.user，但也不报错，继续执行
    } else {
      console.log('[OptionalAuth] No token found in request headers');
    }
    // 如果没有token，不设置req.user，继续执行
    
    next();
  } catch (error) {
    console.error('[OptionalAuth] Middleware error:', error);
    // 即使出错也继续执行，不阻塞请求
    next();
  }
};

module.exports = authMiddleware;
module.exports.optionalAuth = optionalAuthMiddleware; 