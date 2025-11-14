const { _res } = require('@middleware/errorHandler');
const { verifyEmail } = require('../services');

/**
 * 验证邮箱控制器
 */
const verifyEmailController = async (req, res, next) => {
  try {
    const { token } = req.query;

    if (!token) {
      return _res['400'](res, 'api.auth.params_required', {
        field: 'token'
      });
    }

    const result = await verifyEmail(token);
    
    return _res['200'](res, result, 'api.auth.email_verified');
  } catch (error) {
    console.error('Verify email error:', error);
    
    if (error.message.includes('Invalid or expired')) {
      return _res['400'](res, 'api.auth.invalid_token', {
        message: error.message
      });
    }

    next(error);
  }
};

module.exports = verifyEmailController;

