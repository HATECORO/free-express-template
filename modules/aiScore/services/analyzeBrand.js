const { _res } = require('@middleware/errorHandler');
const { 
  analyzeBrandWithGPT, 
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

/**
 * 分析品牌在各大AI平台中的收录情况
 * 
 * 策略说明：
 * 1. 优先使用GPT分析品牌（如果配置了API密钥）
 * 2. 基于GPT的分析结果，智能估算各平台的收录情况
 * 3. 如果没有GPT API密钥，使用基于品牌名称的模拟数据
 * 
 * 优势：
 * - 只需一个API密钥（GPT），成本可控
 * - 基于真实AI分析，结果更准确
 * - 智能估算各平台情况，无需调用所有平台API
 * 
 * @param {Object} req - Express请求对象
 * @param {Object} res - Express响应对象
 * @param {Function} next - Express next函数
 */
const analyzeBrand = async (req, res, next) => {
  try {
    const { brandName } = req.body;
    
    if (!brandName || typeof brandName !== 'string' || brandName.trim().length === 0) {
      return _res['400'](res, null, 'api.common.invalid_params', {
        field: 'brandName',
        message: 'Brand name is required'
      });
    }

    const trimmedBrandName = brandName.trim();
    const apiKey = process.env.OPENAI_API_KEY;
    
    let platformResults;
    let analysisMethod = 'simulation'; // 'gpt' 或 'simulation' 或 'sample'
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
    // 使用GPT分析（如果有API key）
    else if (apiKey) {
      try {
        console.log(`Analyzing brand "${trimmedBrandName}" with GPT...`);
        const gptAnalysis = await analyzeBrandWithGPT(trimmedBrandName, apiKey);
        platformResults = generatePlatformDataFromAnalysis(trimmedBrandName, gptAnalysis);
        analysisMethod = 'gpt';
        // 保存GPT分析的详细信息
        brandInfo = gptAnalysis.brandInfo || null;
        visibility = gptAnalysis.visibility || null;
        competitors = gptAnalysis.competitors || [];
        customerEngagement = gptAnalysis.customerEngagement || null;
        contentQuality = gptAnalysis.contentQuality || null;
        trustworthiness = gptAnalysis.trustworthiness || null;
        geographicReach = gptAnalysis.geographicReach || null;
        console.log(`GPT analysis completed for "${trimmedBrandName}"`);
      } catch (error) {
        console.warn(`GPT analysis failed, falling back to simulation:`, error.message);
        // GPT分析失败，回退到模拟数据
        platformResults = generateDefaultPlatformData(trimmedBrandName);
        competitors = generateDefaultCompetitors(trimmedBrandName);
        visibility = generateDefaultVisibilityData(trimmedBrandName, platformResults);
        customerEngagement = generateDefaultCustomerEngagement(trimmedBrandName, platformResults);
        contentQuality = generateDefaultContentQuality(trimmedBrandName, platformResults);
        trustworthiness = generateDefaultTrustworthiness(trimmedBrandName, platformResults);
        geographicReach = generateDefaultGeographicReach(trimmedBrandName, platformResults);
      }
    } else {
      // 没有API密钥，使用模拟数据
      console.log(`No API key configured, using simulation for "${trimmedBrandName}"`);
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
      analysisMethod: analysisMethod // 标识使用的分析方法
    };
    
    return _res['200'](res, responseData);
  } catch (error) {
    console.error('Analyze brand error:', error);
    next(error);
  }
};

module.exports = analyzeBrand;

