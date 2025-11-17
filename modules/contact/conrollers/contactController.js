const { _res } = require('@middleware/errorHandler');
const { createContactMessage } = require('../services');

/**
 * 创建联系消息控制器
 */
const createContactMessageController = async (req, res, next) => {
  try {
    const { name, email, brand, message } = req.body;

    // 参数验证
    if (!name || !email || !message) {
      return _res['400'](res, 'api.contact.params_required', {
        field: 'name, email, message'
      });
    }

    // 邮箱格式验证
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return _res['400'](res, 'api.contact.invalid_email', {
        message: 'Invalid email format'
      });
    }

    // 获取用户ID（如果已登录）
    // 确保 userId 是数字或 null，不会是 undefined
    const userId = (req.user && req.user.id) ? Number(req.user.id) : null;
    
    // 调试日志
    console.log('[ContactController] Request user info:', {
      hasUser: !!req.user,
      userId: userId,
      userIdType: typeof userId,
      userObject: req.user ? { id: req.user.id, username: req.user.username } : null,
      authorizationHeader: req.headers['authorization'] ? 'present' : 'missing'
    });

    // 获取客户端IP
    const ipAddress = req.ip || 
                     req.connection.remoteAddress || 
                     req.headers['x-forwarded-for']?.split(',')[0]?.trim() || 
                     'unknown';

    // 获取UserAgent
    const userAgent = req.headers['user-agent'] || null;

    // 创建联系消息
    const contactMessage = await createContactMessage({
      userId,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      brand: brand ? brand.trim() : null,
      message: message.trim(),
      ipAddress,
      userAgent
    });
    
    // 调试日志：确认存储的 user_id
    console.log('[ContactController] Contact message created:', {
      id: contactMessage.id,
      userId: contactMessage.user_id,
      email: contactMessage.email
    });

    return _res['200'](res, {
      id: contactMessage.id,
      message: 'Contact message submitted successfully'
    }, 'api.contact.submit_success');
  } catch (error) {
    console.error('Create contact message error:', error);
    
    // 处理已知错误
    if (error.message.includes('required') || error.message.includes('Invalid email')) {
      return _res['400'](res, 'api.contact.validation_error', {
        message: error.message
      });
    }

    next(error);
  }
};

module.exports = {
  createContactMessageController
};

