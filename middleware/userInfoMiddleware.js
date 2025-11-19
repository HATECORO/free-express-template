/**
 * 用户信息中间件
 * 从 cookie 或 header 中解析 token，获取用户信息并传递给模板
 */

const { verifyToken } = require('../utils/jwtUtils');

/**
 * 用户信息中间件
 * 解析 token 并将用户信息添加到 res.locals 供模板使用
 */
const userInfoMiddleware = (req, res, next) => {
  try {
    // 从多个来源获取 token：
    // 1. Cookie (服务端渲染时最可靠)
    // 2. x-token header
    // 3. Authorization Bearer header
    const tokenFromCookie = req.cookies?.auth_token;
    const tokenFromHeader = req.headers['x-token'] || 
                           (req.headers['authorization'] && req.headers['authorization'].replace(/^Bearer\s+/i, ''));
    
    const token = tokenFromCookie || tokenFromHeader;
    
    // 初始化用户信息为 null
    res.locals.user = null;
    res.locals.isLoggedIn = false;
    // 添加当前路径，用于导航高亮
    res.locals.currentPath = req.path;
    
    if (token) {
      const decoded = verifyToken(token);
      if (decoded) {
        // 将用户信息添加到 res.locals 供模板使用
        res.locals.user = {
          id: decoded.id,
          username: decoded.username,
          email: decoded.email,
          role: decoded.role
        };
        res.locals.isLoggedIn = true;
        
        console.log('[UserInfoMiddleware] User authenticated:', {
          id: decoded.id,
          username: decoded.username,
          tokenSource: tokenFromCookie ? 'cookie' : 'header'
        });
      } else {
        console.log('[UserInfoMiddleware] Token invalid or expired');
      }
    } else {
      console.log('[UserInfoMiddleware] No token found');
    }
    
    next();
  } catch (error) {
    console.error('[UserInfoMiddleware] Error:', error);
    // 即使出错也继续执行，不阻塞请求
    res.locals.user = null;
    res.locals.isLoggedIn = false;
    res.locals.currentPath = req.path;
    next();
  }
};

module.exports = userInfoMiddleware;

