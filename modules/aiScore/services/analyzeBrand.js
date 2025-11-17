const { _res } = require('@middleware/errorHandler');
const { 
  generatePlatformDataFromAnalysis,
  generateDefaultPlatformData,
  generateDefaultCompetitors,
  generateDefaultVisibilityData,
  generateDefaultCustomerEngagement,
  generateDefaultContentQuality,
  generateDefaultTrustworthiness,
  generateDefaultGeographicReach
} = require('./brandAnalyzer');
const { getSampleData } = require('./sampleData');
const { createAdapterFromEnv, createAdapter, ADAPTER_TYPES } = require('../adapters');
const { checkUsageQuota, incrementUsage, createAnalysisRecord } = require('../../analysis/services');

/**
 * 分析品牌在各大AI平台中的收录情况
 * 
 * 策略说明：
 * 1. 优先检查是否有示例数据
 * 2. 使用AI平台分析品牌（支持OpenAI、DeepSeek等，可通过请求参数指定）
 * 3. 如果没有配置AI平台API密钥，使用基于品牌名称的模拟数据
 * 
 * 优势：
 * - 支持多种AI平台（OpenAI、DeepSeek等），可灵活切换
 * - 统一的数据模型，确保不同AI平台返回相同格式
 * - 基于真实AI分析，结果更准确
 * - 智能估算各平台情况，无需调用所有平台API
 * 
 * 请求参数：
 * - brandName: 品牌名称（必需）
 * - aiProvider: AI平台类型（可选，'openai' | 'deepseek'，默认从环境变量自动选择）
 * 
 * @param {Object} req - Express请求对象
 * @param {Object} res - Express响应对象
 * @param {Function} next - Express next函数
 */
const analyzeBrand = async (req, res, next) => {
  const startTime = Date.now();
  let quotaCheckResult = null;
  let recordId = null;
  
  try {
    const { brandName, aiProvider } = req.body;
    
    if (!brandName || typeof brandName !== 'string' || brandName.trim().length === 0) {
      return _res['400'](res, null, 'api.common.invalid_params', {
        field: 'brandName',
        message: 'Brand name is required'
      });
    }

    const trimmedBrandName = brandName.trim();
    
    // 获取用户信息（可能未登录）
    const userId = req.user?.id || null;
    const ipAddress = req.ip || req.connection.remoteAddress || req.headers['x-forwarded-for'] || 'unknown';
    const userAgent = req.headers['user-agent'] || null;
    
    // Debug: Log authentication status
    console.log('=== Analysis Request Debug ===');
    console.log('Brand name:', trimmedBrandName);
    console.log('User ID:', userId);
    console.log('Has req.user:', !!req.user);
    console.log('Token in headers:', !!(req.headers['x-token'] || req.headers['authorization']));
    if (req.user) {
      console.log('User info:', { id: req.user.id, username: req.user.username });
    }
    
    // 检查使用配额
    console.log('[AnalyzeBrand] Checking quota before analysis:', { userId, ipAddress, hasUserAgent: !!userAgent });
    quotaCheckResult = await checkUsageQuota({
      userId,
      ipAddress,
      userAgent
    });
    
    console.log('[AnalyzeBrand] Quota check result:', quotaCheckResult);
    
    if (!quotaCheckResult.canUse) {
      console.log('[AnalyzeBrand] Quota check failed, returning 403:', quotaCheckResult);
      return _res['403'](res, 'api.analysis.quota_exceeded', {
        message: quotaCheckResult.message,
        remainingQuota: quotaCheckResult.remainingQuota,
        isLoggedIn: quotaCheckResult.isLoggedIn || false
      });
    }
    
    let platformResults;
    let analysisMethod = 'simulation'; // 'openai' | 'deepseek' | 'simulation' | 'sample'
    let brandInfo = null;
    let visibility = null;
    let competitors = [];
    let customerEngagement = null;
    let contentQuality = null;
    let trustworthiness = null;
    let geographicReach = null;
    
    // 优先检查是否有示例数据
    const sampleData = getSampleData(trimmedBrandName);
    if (sampleData) {
      console.log(`Using sample data for "${trimmedBrandName}"`);
      platformResults = generatePlatformDataFromAnalysis(trimmedBrandName, sampleData);
      analysisMethod = 'sample';
      brandInfo = sampleData.brandInfo || null;
      visibility = sampleData.visibility || null;
      competitors = sampleData.competitors || [];
      customerEngagement = sampleData.customerEngagement || null;
      contentQuality = sampleData.contentQuality || null;
      trustworthiness = sampleData.trustworthiness || null;
      geographicReach = sampleData.geographicReach || null;
    }
    // 使用AI平台分析（如果配置了API key）
    else {
      try {
        // 创建AI适配器
        let adapter;
        if (aiProvider) {
          // 如果指定了AI平台，尝试创建该平台的适配器
          const apiKey = aiProvider === ADAPTER_TYPES.OPENAI 
            ? process.env.OPENAI_API_KEY 
            : aiProvider === ADAPTER_TYPES.DEEPSEEK 
            ? process.env.DEEPSEEK_API_KEY 
            : null;
          
          if (!apiKey) {
            throw new Error(`${aiProvider} API key is not configured`);
          }
          
          adapter = createAdapter(aiProvider, {
            apiKey,
            baseUrl: aiProvider === ADAPTER_TYPES.DEEPSEEK 
              ? process.env.DEEPSEEK_API_BASE_URL || 'https://api.deepseek.com'
              : process.env.OPENAI_API_BASE_URL || 'https://api.openai.com'
          });
          analysisMethod = aiProvider;
        } else {
          // 从环境变量自动选择可用的适配器
          adapter = createAdapterFromEnv();
          if (adapter) {
            // 根据适配器名称确定方法名称
            const adapterName = adapter.getAdapterName().toLowerCase();
            analysisMethod = adapterName === 'openai' ? 'openai' : 
                           adapterName === 'deepseek' ? 'deepseek' : 
                           adapterName;
          }
        }
        
        if (adapter) {
          const adapterName = adapter.getAdapterName();
          console.log(`Analyzing brand "${trimmedBrandName}" with ${adapterName}...`);
          const aiAnalysis = await adapter.analyzeBrand(trimmedBrandName);
          platformResults = generatePlatformDataFromAnalysis(trimmedBrandName, aiAnalysis);
          
          // 保存AI分析的详细信息
          brandInfo = aiAnalysis.brandInfo || null;
          visibility = aiAnalysis.visibility || null;
          competitors = aiAnalysis.competitors || [];
          customerEngagement = aiAnalysis.customerEngagement || null;
          contentQuality = aiAnalysis.contentQuality || null;
          trustworthiness = aiAnalysis.trustworthiness || null;
          geographicReach = aiAnalysis.geographicReach || null;
          console.log(`${adapterName} analysis completed for "${trimmedBrandName}"`);
        } else {
          throw new Error('No AI provider configured');
        }
      } catch (error) {
        console.warn(`AI analysis failed, falling back to simulation:`, error.message);
        // AI分析失败，回退到模拟数据
        platformResults = generateDefaultPlatformData(trimmedBrandName);
        competitors = generateDefaultCompetitors(trimmedBrandName);
        visibility = generateDefaultVisibilityData(trimmedBrandName, platformResults);
        customerEngagement = generateDefaultCustomerEngagement(trimmedBrandName, platformResults);
        contentQuality = generateDefaultContentQuality(trimmedBrandName, platformResults);
        trustworthiness = generateDefaultTrustworthiness(trimmedBrandName, platformResults);
        geographicReach = generateDefaultGeographicReach(trimmedBrandName, platformResults);
      }
    }
    
    // 如果没有获取到AI分析结果，使用模拟数据
    if (!platformResults) {
      console.log(`No AI provider configured, using simulation for "${trimmedBrandName}"`);
      platformResults = generateDefaultPlatformData(trimmedBrandName);
      competitors = generateDefaultCompetitors(trimmedBrandName);
      visibility = generateDefaultVisibilityData(trimmedBrandName, platformResults);
      customerEngagement = generateDefaultCustomerEngagement(trimmedBrandName, platformResults);
      contentQuality = generateDefaultContentQuality(trimmedBrandName, platformResults);
      trustworthiness = generateDefaultTrustworthiness(trimmedBrandName, platformResults);
      geographicReach = generateDefaultGeographicReach(trimmedBrandName, platformResults);
    }
    
    // 计算总体评分
    const scores = Object.values(platformResults).map(result => result.score);
    const overallScore = Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length);
    
    // 计算其他指标
    const totalMentions = Object.values(platformResults).reduce((sum, result) => sum + result.mentions, 0);
    const indexedPlatforms = Object.values(platformResults).filter(result => result.status === 'indexed').length;
    const coverageRate = ((indexedPlatforms / Object.keys(platformResults).length) * 100).toFixed(0);
    
    // 格式化响应数据
    const responseTimeMs = Date.now() - startTime;
    const responseData = {
      brandName: trimmedBrandName,
      overallScore,
      platforms: platformResults,
      brandInfo: brandInfo,
      visibility: visibility,
      competitors: competitors,
      customerEngagement: customerEngagement,
      contentQuality: contentQuality,
      trustworthiness: trustworthiness,
      geographicReach: geographicReach,
      metrics: {
        totalMentions,
        indexedPlatforms: `${indexedPlatforms}/${Object.keys(platformResults).length}`,
        averageScore: overallScore,
        coverageRate: `${coverageRate}%`
      },
      analyzedAt: new Date().toISOString(),
      analysisMethod: analysisMethod, // 标识使用的分析方法
      remainingQuota: quotaCheckResult.remainingQuota // 返回剩余配额
    };
    
    // 记录分析请求和响应（异步执行，不阻塞响应）
    createAnalysisRecord({
      userId,
      brandName: trimmedBrandName,
      requestData: { brandName: trimmedBrandName, aiProvider },
      responseData: responseData,
      analysisMethod,
      aiProvider: analysisMethod === 'openai' || analysisMethod === 'deepseek' ? analysisMethod : null,
      overallScore,
      ipAddress,
      userAgent,
      status: 'success',
      errorMessage: null,
      responseTimeMs
    }).then(recordId => {
      // 增加使用次数
      if (quotaCheckResult.quotaId) {
        incrementUsage(quotaCheckResult.quotaId);
      }
    }).catch(err => {
      console.error('Failed to record analysis:', err);
      // 即使记录失败，也增加使用次数
      if (quotaCheckResult.quotaId) {
        incrementUsage(quotaCheckResult.quotaId);
      }
    });
    
    return _res['200'](res, responseData);
  } catch (error) {
    console.error('Analyze brand error:', error);
    
    // 记录错误（异步执行）
    const responseTimeMs = Date.now() - startTime;
    const userId = req.user?.id || null;
    const ipAddress = req.ip || req.connection.remoteAddress || req.headers['x-forwarded-for'] || 'unknown';
    const userAgent = req.headers['user-agent'] || null;
    const { brandName } = req.body || {};
    
    createAnalysisRecord({
      userId,
      brandName: brandName?.trim() || 'unknown',
      requestData: req.body || {},
      responseData: null,
      analysisMethod: null,
      aiProvider: null,
      overallScore: null,
      ipAddress,
      userAgent,
      status: 'error',
      errorMessage: error.message || 'Unknown error',
      responseTimeMs
    }).catch(err => {
      console.error('Failed to record error:', err);
    });
    
    next(error);
  }
};

module.exports = analyzeBrand;

