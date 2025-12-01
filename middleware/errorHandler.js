/**
 * 统一错误处理中间件
 */
const fs = require('fs');
const path = require('path');
const { getTranslation } = require('./languageMiddleware');

// 创建错误日志流
const errorLogStream = fs.createWriteStream(path.join(__dirname, '../logs/error.log'), { flags: 'a' });

/**
 * API响应统一格式化基础函数
 * @private
 */
const _formatResponse = (options) => {
  const { res, code, data, msgKey, params = {}, errors = null } = options;
  const lang = res.locals.currentLang || 'en';
  
  // 如果没有提供msgKey，根据状态码自动确定默认的消息键
  let finalMsgKey = msgKey;
  if (!finalMsgKey) {
    switch (code) {
      case 200:
        finalMsgKey = data && Array.isArray(data) && data.length === 0 ? 'api.common.not_found' : 'api.common.success';
        break;
      case 201:
        finalMsgKey = 'api.common.success';
        break;
      case 400:
        finalMsgKey = 'api.common.invalid_params';
        break;
      case 401:
        finalMsgKey = 'api.common.unauthorized';
        break;
      case 403:
        finalMsgKey = 'api.common.forbidden';
        break;
      case 404:
        finalMsgKey = 'api.common.not_found';
        break;
      case 500:
        finalMsgKey = 'api.common.error';
        break;
      case 503:
        finalMsgKey = 'api.common.system_busy';
        break;
      default:
        finalMsgKey = 'api.common.error';
    }
  }
  
  const msg = getTranslation(finalMsgKey, lang, params);
  
  const response = {
    code,
    msg,
    data: data || null
  };
  
  if (errors) {
    response.errors = errors;
  }
  
  return res.status(code >= 400 ? code : 200).json(response);
};

/**
 * API响应统一格式化
 */
const _res = {
  /**
   * 返回成功响应 (200)
   * @param {Object} res - Express响应对象
   * @param {Object|Array} data - 响应数据
   * @param {string} [msgKey=null] - 消息国际化键，若为null则自动选择
   * @param {Object} [params={}] - 消息参数
   */
  '200': (res, data, msgKey = null, params = {}) => _formatResponse({
    res,
    code: 200,
    data,
    msgKey,
    params
  }),
  
  /**
   * 返回创建成功响应 (201)
   * @param {Object} res - Express响应对象
   * @param {Object|Array} data - 响应数据
   * @param {string} [msgKey=null] - 消息国际化键，若为null则自动选择
   * @param {Object} [params={}] - 消息参数
   */
  '201': (res, data, msgKey = null, params = {}) => _formatResponse({
    res,
    code: 201,
    data,
    msgKey,
    params
  }),
  
  /**
   * 返回参数错误响应 (400)
   * @param {Object} res - Express响应对象
   * @param {string} [msgKey=null] - 消息国际化键，若为null则自动选择
   * @param {Object} [params={}] - 消息参数
   * @param {Object} [errors=null] - 错误详情
   */
  '400': (res, msgKey = null, params = {}, errors = null) => _formatResponse({
    res,
    code: 400,
    data: null,
    msgKey,
    params,
    errors
  }),
  
  /**
   * 返回未授权响应 (401)
   * @param {Object} res - Express响应对象
   * @param {string} [msgKey=null] - 消息国际化键，若为null则自动选择
   * @param {Object} [params={}] - 消息参数
   */
  '401': (res, msgKey = null, params = {}) => _formatResponse({
    res,
    code: 401,
    data: null,
    msgKey,
    params
  }),
  
  /**
   * 返回禁止访问响应 (403)
   * @param {Object} res - Express响应对象
   * @param {string} [msgKey=null] - 消息国际化键，若为null则自动选择
   * @param {Object} [params={}] - 消息参数（如果包含 data 字段，会作为响应数据返回）
   */
  '403': (res, msgKey = null, params = {}) => {
    // 如果 params 中包含 data 字段，将其作为响应数据
    // 否则将 params 作为翻译参数，data 为 null
    const hasData = params && typeof params === 'object' && 'data' in params;
    const responseData = hasData ? params.data : null;
    const translationParams = hasData ? { ...params } : params;
    if (hasData) {
      delete translationParams.data;
    }
    
    return _formatResponse({
      res,
      code: 403,
      data: responseData || (params && params.isLoggedIn !== undefined ? params : null),
      msgKey,
      params: translationParams
    });
  },
  
  /**
   * 返回资源不存在响应 (404)
   * @param {Object} res - Express响应对象
   * @param {string} [msgKey=null] - 消息国际化键，若为null则自动选择
   * @param {Object} [params={}] - 消息参数
   */
  '404': (res, msgKey = null, params = {}) => _formatResponse({
    res,
    code: 404,
    data: null,
    msgKey,
    params
  }),
  
  /**
   * 返回服务器错误响应 (500)
   * @param {Object} res - Express响应对象
   * @param {string} [msgKey=null] - 消息国际化键，若为null则自动选择
   * @param {Object} [params={}] - 消息参数
   * @param {Object} [errors=null] - 错误详情
   */
  '500': (res, msgKey = null, params = {}, errors = null) => _formatResponse({
    res,
    code: 500,
    data: null,
    msgKey,
    params,
    errors
  }),
  
  /**
   * 返回系统繁忙响应 (503)
   * @param {Object} res - Express响应对象
   * @param {string} [msgKey=null] - 消息国际化键，若为null则自动选择
   * @param {Object} [params={}] - 消息参数
   * @param {Object} [errors=null] - 错误详情
   */
  '503': (res, msgKey = null, params = {}, errors = null) => _formatResponse({
    res,
    code: 503,
    data: null,
    msgKey,
    params,
    errors
  }),
  
  /**
   * 自定义响应
   * @param {Object} options - 响应选项
   */
  custom: (options) => _formatResponse(options),
  
  // 保留旧方法的别名，以保持向后兼容性
  success: (res, data, params = {}) => _res['200'](res, data, 'api.common.success', params),
  created: (res, data, params = {}) => _res['201'](res, data, 'api.common.success', params),
  notFound: (res, params = {}) => _res['200'](res, [], 'api.common.not_found', params),
  badRequest: (res, params = {}) => _res['400'](res, 'api.common.invalid_params', params),
  unauthorized: (res, params = {}) => _res['401'](res, 'api.common.unauthorized', params),
  forbidden: (res, params = {}) => _res['403'](res, 'api.common.forbidden', params),
  notExists: (res, msgKey = 'api.common.not_found', params = {}) => _res['404'](res, msgKey, params),
  error: (res, errors = null, params = {}) => _res['500'](res, 'api.common.error', params, errors),
  busy: (res, errors = null, params = {}) => _res['503'](res, 'api.common.system_busy', params, errors)
};

/**
 * 参数验证中间件
 * @param {Object} options - 验证选项
 * @param {Array} options.requiredParams - 必需的参数名数组
 * @param {string} [options.source='query'] - 参数来源 ('query', 'body', 'params')
 * @returns {Function} 中间件函数
 */
const _valid = (options) => {
  const { requiredParams, source = 'query' } = options;

  return (req, res, next) => {
    // 如果没有 requiredParams 或为空数组，直接跳过验证
    if (!requiredParams || !Array.isArray(requiredParams) || requiredParams.length === 0) {
      return next();
    }

    const params = req[source];
    const missingParams = [];
    for (const param of requiredParams) {
      if (params[param] === undefined || params[param] === null || params[param] === '') {
        missingParams.push(param);
      }
    }
    
    if (missingParams.length > 0) {
      return _res['400'](res, 'api.common.params_required', { params: missingParams.join(', ') });
    }
    
    next();
  };
};

/**
 * 错误处理中间件
 */
const errorHandler = (err, req, res, next) => {
  // 记录错误到日志文件
  errorLogStream.write(`${new Date().toISOString()}: ${err.stack || err.message}\n`);
  
  // 确定状态码
  const statusCode = err.status || 500;
  
  // 根据状态码选择合适的响应方法
  if (_res[statusCode.toString()]) {
    // 如果错误对象中有msgKey，则使用它，否则让系统自动选择
    return _res[statusCode.toString()](res, err.msgKey || null, err.params || {}, err.errors);
  } else {
    // 默认使用500错误
    return _res['500'](res, err.msgKey || null, err.params || {}, err.errors);
  }
};

module.exports = {
  _res,
  _valid,
  errorHandler,
  // 保留旧的函数名以兼容现有代码
  formatResponse: _res.custom,
  validateParams: (requiredParams, source = 'query') => _valid({ requiredParams, source })
}; 