const { _res } = require('@middleware/errorHandler');

/**
 * 获取IP位置信息服务
 * 调用 ipapi.co API 获取当前IP的地理位置信息
 */
const getIpLocationService = async (req, res, next) => {
  try {
    // 调用 ipapi.co API
    const response = await fetch('https://ipapi.co/json/', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'renogy-shopify-backend/1.0'
      }
    });

    const result = await response.json();
    
    // 检查API响应状态
    if (!response.ok) {
      console.error('IP Location API error:', result);
      return _res['503'](res, 'api.common.system_busy', {}, {
        error: `IP Location API error: ${response.status} ${response.statusText}`,
        details: result
      });
    }
    
    // 检查是否有错误信息
    if (result.error) {
      console.error('IP Location API returned error:', result);
      return _res['400'](res, null, {}, {
        error: result.error,
        reason: result.reason,
        message: result.message
      });
    }
    
    
    return _res['200'](res, result);
  } catch (error) {
    console.error('IP Location service error:', error);
    next(error);
  }
};

module.exports = getIpLocationService;
