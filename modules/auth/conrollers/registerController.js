const { _res } = require('@middleware/errorHandler');
const { register } = require('../services');

/**
 * 用户注册控制器
 */
const registerController = async (req, res, next) => {
  try {
    const { username, email, password, phone } = req.body;

    // 参数验证
    if (!username || !email || !password) {
      return _res['400'](res, 'api.auth.params_required', {
        field: 'username, email, password'
      });
    }

    const result = await register({
      username: username.trim(),
      email: email.trim().toLowerCase(),
      password,
      phone: phone ? phone.trim() : null
    });

    // 返回用户信息（不包含emailVerificationToken，实际项目中应该通过邮件发送）
    return _res['201'](res, {
      user: result.user,
      message: 'Registration successful. Please check your email to verify your account.'
    }, 'api.auth.register_success');
  } catch (error) {
    console.error('Register error:', error);
    
    // 处理数据库唯一性约束错误
    if (error.code === 'ER_DUP_ENTRY') {
      if (error.sqlMessage && error.sqlMessage.includes('uk_username')) {
        return _res['400'](res, 'api.auth.user_exists', {
          message: 'Username already exists'
        });
      }
      if (error.sqlMessage && error.sqlMessage.includes('uk_email')) {
        return _res['400'](res, 'api.auth.user_exists', {
          message: 'Email already exists'
        });
      }
      return _res['400'](res, 'api.auth.user_exists', {
        message: 'User already exists'
      });
    }
    
    // 处理已知错误
    if (error.message.includes('already exists')) {
      return _res['400'](res, 'api.auth.user_exists', {
        message: error.message
      });
    }
    
    if (error.message.includes('Invalid email format')) {
      return _res['400'](res, 'api.auth.invalid_email', {
        message: error.message
      });
    }
    
    if (error.message.includes('Password')) {
      return _res['400'](res, 'api.auth.weak_password', {
        message: error.message
      });
    }

    next(error);
  }
};

module.exports = registerController;

