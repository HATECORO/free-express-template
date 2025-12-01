/**
 * 个人中心控制器
 */
const { getUserRecords, getRecordDetail } = require('../services');
const { _res } = require('../../../middleware/errorHandler');

/**
 * 获取个人中心页面（分析记录列表）
 */
const getProfilePage = async (req, res) => {
  try {
    // 用户信息已经在 userInfoMiddleware 中设置到 res.locals.user
    const userId = req.user ? req.user.id : null;
    
    if (!userId) {
      // 如果没有用户信息，重定向到登录页
      return res.redirect('/login');
    }
    
    // 获取页码参数（确保是整数）
    const page = parseInt(req.query.page, 10) || 1;
    const pageSize = 10;
    
    // 获取用户记录
    const result = await getUserRecords(userId, page, pageSize);
    
    res.render('profile', {
      _process: req._process,
      title: 'My Profile - AI Score',
      isEnglish: true,
      records: result.records,
      pagination: result.pagination
    });
  } catch (error) {
    console.error('Get profile page error:', error);
    res.status(500).render('error', {
      _process: req._process,
      title: 'Error - AI Score',
      message: 'Failed to load profile page',
      error: error
    });
  }
};

/**
 * 获取分析记录详情页面
 */
const getRecordDetailPage = async (req, res) => {
  try {
    const userId = req.user ? req.user.id : null;
    
    if (!userId) {
      return res.redirect('/login');
    }
    
    const recordId = parseInt(req.params.id);
    
    if (!recordId) {
      return res.status(400).render('error', {
        _process: req._process,
        title: 'Error - AI Score',
        message: 'Invalid record ID'
      });
    }
    
    // 获取记录详情
    const record = await getRecordDetail(recordId, userId);
    
    if (!record) {
      return res.status(404).render('error', {
        _process: req._process,
        title: 'Not Found - AI Score',
        message: 'Record not found or you do not have permission to view it'
      });
    }
    
    // Stringify JSON fields for safe rendering in Handlebars
    // Note: We need to double-stringify for Handlebars to handle it correctly
    const recordForRender = {
      ...record,
      responseDataJson: record.responseData ? JSON.stringify(JSON.stringify(record.responseData)) : null,
      requestDataJson: record.requestData ? JSON.stringify(JSON.stringify(record.requestData)) : null
    };
    
    res.render('profile-detail', {
      _process: req._process,
      title: `Analysis Detail - ${record.brandName} - AI Score`,
      isEnglish: true,
      record: recordForRender
    });
  } catch (error) {
    console.error('Get record detail page error:', error);
    res.status(500).render('error', {
      _process: req._process,
      title: 'Error - AI Score',
      message: 'Failed to load record detail',
      error: error
    });
  }
};

/**
 * API: 获取用户分析记录（JSON格式）
 */
const getUserRecordsApi = async (req, res) => {
  try {
    const userId = req.user ? req.user.id : null;
    
    if (!userId) {
      return _res['401'](res, 'api.auth.unauthorized');
    }
    
    const page = parseInt(req.query.page) || 1;
    const pageSize = parseInt(req.query.pageSize) || 10;
    
    const result = await getUserRecords(userId, page, pageSize);
    
    return _res['200'](res, result);
  } catch (error) {
    console.error('Get user records API error:', error);
    return _res['500'](res, 'api.common.error');
  }
};

/**
 * API: 获取分析记录详情（JSON格式）
 */
const getRecordDetailApi = async (req, res) => {
  try {
    const userId = req.user ? req.user.id : null;
    
    if (!userId) {
      return _res['401'](res, 'api.auth.unauthorized');
    }
    
    const recordId = parseInt(req.params.id);
    
    if (!recordId) {
      return _res['400'](res, 'api.common.invalid_params');
    }
    
    const record = await getRecordDetail(recordId, userId);
    
    if (!record) {
      return _res['404'](res, 'api.common.not_found');
    }
    
    return _res['200'](res, record);
  } catch (error) {
    console.error('Get record detail API error:', error);
    return _res['500'](res, 'api.common.error');
  }
};

module.exports = {
  getProfilePage,
  getRecordDetailPage,
  getUserRecordsApi,
  getRecordDetailApi
};

