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
        data: {
          message: quotaCheckResult.message,
          remainingQuota: quotaCheckResult.remainingQuota,
          isLoggedIn: quotaCheckResult.isLoggedIn || false
        }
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
    
    // 检查环境变量配置
    console.log('=== Environment Variables Check ===');
    const useMockData = process.env.MOCKDATA === 'true' || process.env.MOCKDATA === 'True' || process.env.MOCKDATA === 'TRUE';
    console.log('MOCKDATA:', useMockData ? 'true (will use simulation data)' : 'false (will use AI analysis)');
    console.log('AZURE_OPENAI_API_KEY:', process.env.AZURE_OPENAI_API_KEY ? 'Set (length: ' + process.env.AZURE_OPENAI_API_KEY.length + ')' : 'Not set');
    console.log('AZURE_OPENAI_ENDPOINT:', process.env.AZURE_OPENAI_ENDPOINT || 'Not set');
    console.log('AZURE_OPENAI_DEPLOYMENT:', process.env.AZURE_OPENAI_DEPLOYMENT || 'Not set');
    console.log('OPENAI_API_KEY:', process.env.OPENAI_API_KEY ? 'Set' : 'Not set');
    console.log('DEEPSEEK_API_KEY:', process.env.DEEPSEEK_API_KEY ? 'Set' : 'Not set');
    
    // 如果 MOCKDATA=true，直接使用模拟数据，跳过 AI 分析
    if (useMockData) {
      console.log(`⚠️  MOCKDATA=true, using simulation data for "${trimmedBrandName}"`);
      platformResults = generateDefaultPlatformData(trimmedBrandName);
      competitors = generateDefaultCompetitors(trimmedBrandName);
      visibility = generateDefaultVisibilityData(trimmedBrandName, platformResults);
      customerEngagement = generateDefaultCustomerEngagement(trimmedBrandName, platformResults);
      contentQuality = generateDefaultContentQuality(trimmedBrandName, platformResults);
      trustworthiness = generateDefaultTrustworthiness(trimmedBrandName, platformResults);
      geographicReach = generateDefaultGeographicReach(trimmedBrandName, platformResults);
      analysisMethod = 'simulation';
    }
    // 检查是否有示例数据（但优先使用 AI 分析）
    else {
      const sampleData = getSampleData(trimmedBrandName);
      const useSampleData = false; // 设置为 false 以禁用示例数据优先级，优先使用 AI 分析
      
      if (sampleData && useSampleData) {
        console.log(`⚠️  Using sample data for "${trimmedBrandName}" (sample data takes priority over AI analysis)`);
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
      if (!sampleData || !useSampleData) {
        try {
        console.log('=== Creating AI Adapter ===');
        // 创建AI适配器
        let adapter;
        if (aiProvider) {
          console.log(`Requested AI provider: ${aiProvider}`);
          // 如果指定了AI平台，尝试创建该平台的适配器
          let adapterConfig = {};
          
          if (aiProvider === ADAPTER_TYPES.OPENAI) {
            // 检查是否配置了 Azure OpenAI
            if (process.env.AZURE_OPENAI_API_KEY && process.env.AZURE_OPENAI_ENDPOINT && process.env.AZURE_OPENAI_DEPLOYMENT) {
              adapterConfig = {
                apiKey: process.env.AZURE_OPENAI_API_KEY,
                endpoint: process.env.AZURE_OPENAI_ENDPOINT,
                deployment: process.env.AZURE_OPENAI_DEPLOYMENT,
                apiVersion: process.env.AZURE_OPENAI_API_VERSION || '2024-12-01-preview'
              };
            } else if (process.env.OPENAI_API_KEY) {
              adapterConfig = {
                apiKey: process.env.OPENAI_API_KEY,
                baseUrl: process.env.OPENAI_API_BASE_URL || 'https://api.openai.com'
              };
            } else {
              throw new Error(`${aiProvider} API key is not configured`);
            }
          } else if (aiProvider === ADAPTER_TYPES.DEEPSEEK) {
            if (!process.env.DEEPSEEK_API_KEY) {
              throw new Error(`${aiProvider} API key is not configured`);
            }
            adapterConfig = {
              apiKey: process.env.DEEPSEEK_API_KEY,
              baseUrl: process.env.DEEPSEEK_API_BASE_URL || 'https://api.deepseek.com'
            };
          } else {
            throw new Error(`Unsupported AI provider: ${aiProvider}`);
          }
          
          adapter = createAdapter(aiProvider, adapterConfig);
          analysisMethod = aiProvider;
        } else {
          // 从环境变量自动选择可用的适配器
          console.log('No specific provider requested, auto-selecting from environment...');
          adapter = createAdapterFromEnv();
          if (adapter) {
            const adapterName = adapter.getAdapterName();
            console.log(`✓ Adapter created: ${adapterName}`);
            console.log(`  Is Azure: ${adapter.isAzure || false}`);
            // 根据适配器名称确定方法名称
            analysisMethod = adapterName.toLowerCase() === 'openai' ? 'openai' : 
                           adapterName.toLowerCase() === 'azure openai' ? 'azure-openai' :
                           adapterName.toLowerCase() === 'deepseek' ? 'deepseek' : 
                           adapterName.toLowerCase();
          } else {
            console.log('✗ No adapter could be created from environment variables');
          }
        }
        
        if (adapter) {
          const adapterName = adapter.getAdapterName();
          console.log(`=== Starting AI Analysis ===`);
          console.log(`Analyzing brand "${trimmedBrandName}" with ${adapterName}...`);
          const aiAnalysis = await adapter.analyzeBrand(trimmedBrandName);
          console.log(`✓ AI Analysis completed`);
          console.log(`AI Analysis result:`, JSON.stringify(aiAnalysis, null, 2));
          platformResults = generatePlatformDataFromAnalysis(trimmedBrandName, aiAnalysis);
          
          // 保存AI分析的详细信息
          brandInfo = aiAnalysis.brandInfo || null;
          visibility = aiAnalysis.visibility || null;
          competitors = aiAnalysis.competitors || [];
          customerEngagement = aiAnalysis.customerEngagement || null;
          contentQuality = aiAnalysis.contentQuality || null;
          trustworthiness = aiAnalysis.trustworthiness || null;
          geographicReach = aiAnalysis.geographicReach || null;
          
          // Debug: Log blog-related data
          if (visibility && visibility.data) {
            console.log(`[Blog Detection Debug] Visibility data for "${trimmedBrandName}":`, {
              hasBlog: visibility.data.hasBlog,
              blogInfo: visibility.data.blogInfo,
              hasWebsite: visibility.data.hasWebsite,
              websiteUrl: visibility.data.websiteUrl
            });
          }
          
          console.log(`${adapterName} analysis completed for "${trimmedBrandName}"`);
        } else {
          throw new Error('No AI provider configured');
        }
      } catch (error) {
        console.error(`=== AI Analysis Failed ===`);
        console.error(`Error message:`, error.message);
        console.error(`Error stack:`, error.stack);
        console.warn(`⚠️  AI analysis failed, falling back to simulation:`, error.message);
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
    }
    
    // 如果没有获取到AI分析结果，使用模拟数据
    if (!platformResults) {
      console.log(`⚠️  No platform results generated, using simulation for "${trimmedBrandName}"`);
      platformResults = generateDefaultPlatformData(trimmedBrandName);
      competitors = generateDefaultCompetitors(trimmedBrandName);
      visibility = generateDefaultVisibilityData(trimmedBrandName, platformResults);
      customerEngagement = generateDefaultCustomerEngagement(trimmedBrandName, platformResults);
      contentQuality = generateDefaultContentQuality(trimmedBrandName, platformResults);
      trustworthiness = generateDefaultTrustworthiness(trimmedBrandName, platformResults);
      geographicReach = generateDefaultGeographicReach(trimmedBrandName, platformResults);
    }
    
    // Calculate overall score based on AI Visibility Metrics (aiCitations, mediaImpact, coverage)
    // The overall score should reflect the visibility dimensions: if all are low (red), score should be low; if all are high (green), score should be high
    let overallScore = 50; // Default middle score
    
    if (visibility && (visibility.aiCitations !== undefined || visibility.mediaImpact !== undefined || visibility.coverage !== undefined)) {
      const dimensions = [];
      if (visibility.aiCitations !== undefined) dimensions.push(visibility.aiCitations);
      if (visibility.mediaImpact !== undefined) dimensions.push(visibility.mediaImpact);
      if (visibility.coverage !== undefined) dimensions.push(visibility.coverage);
      
      if (dimensions.length > 0) {
        // Convert 1-10 scale to 0-100 scale and calculate average
        const avgDimension = dimensions.reduce((sum, val) => sum + val, 0) / dimensions.length;
        overallScore = Math.round(avgDimension * 10); // Convert 1-10 to 0-100
      }
    } else {
      // Fallback: use platform scores if visibility dimensions are not available
      const scores = Object.values(platformResults).map(result => result.score);
      if (scores.length > 0) {
        overallScore = Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length);
      }
    }
    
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
    
    console.log(`=== Final Response Data ===`);
    console.log(`Analysis Method: ${analysisMethod}`);
    console.log(`Overall Score: ${overallScore}`);
    console.log(`Platforms Count: ${Object.keys(platformResults).length}`);
    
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

