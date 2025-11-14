const { _res } = require('@middleware/errorHandler');
const { getUserById } = require('../services');

/**
 * 获取当前用户信息控制器
 * 需要认证中间件
 */
const getUserController = async (req, res, next) => {
  try {
    // 从认证中间件获取用户ID
    const userId = req.user?.id;
    
    if (!userId) {
      return _res['401'](res, 'api.auth.unauthorized');
    }

    const user = await getUserById(userId);
    
    return _res['200'](res, { user }, 'api.common.success');
  } catch (error) {
    console.error('Get user error:', error);
    
    if (error.message.includes('not found')) {
      return _res['404'](res, 'api.auth.user_not_found');
    }

    next(error);
  }
};

module.exports = getUserController;

