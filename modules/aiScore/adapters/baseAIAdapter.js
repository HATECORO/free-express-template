/**
 * AI平台适配器基类
 * 所有AI平台适配器必须继承此类
 */

const { generatePromptForAI, validateSchema } = require('../models/brandAnalysisSchema');

class BaseAIAdapter {
  /**
   * 构造函数
   * @param {Object} config - 配置对象
   * @param {string} config.apiKey - API密钥
   * @param {string} config.model - 模型名称（可选）
   * @param {string} config.baseUrl - API基础URL（可选）
   */
  constructor(config = {}) {
    this.apiKey = config.apiKey;
    this.model = config.model || this.getDefaultModel();
    this.baseUrl = config.baseUrl || this.getDefaultBaseUrl();
  }

  /**
   * 获取适配器名称（子类必须实现）
   * @returns {string}
   */
  getAdapterName() {
    throw new Error('getAdapterName() must be implemented by subclass');
  }

  /**
   * 获取默认模型名称（子类必须实现）
   * @returns {string}
   */
  getDefaultModel() {
    throw new Error('getDefaultModel() must be implemented by subclass');
  }

  /**
   * 获取默认API基础URL（子类必须实现）
   * @returns {string}
   */
  getDefaultBaseUrl() {
    throw new Error('getDefaultBaseUrl() must be implemented by subclass');
  }

  /**
   * 分析品牌
   * @param {string} brandName - 品牌名称
   * @returns {Promise<Object>} 符合Schema的数据
   */
  async analyzeBrand(brandName) {
    if (!this.apiKey) {
      throw new Error(`${this.getAdapterName()} API key is required`);
    }

    try {
      // 生成提示词
      const prompt = generatePromptForAI(brandName);
      console.log(`Generated prompt length: ${prompt.length} characters`);
      
      // 调用AI平台API
      const rawResponse = await this.callAPI(brandName, prompt);
      console.log(`=== Raw API Response ===`);
      console.log(JSON.stringify(rawResponse, null, 2));
      
      // 解析响应
      const parsedData = this.parseResponse(rawResponse, brandName);
      console.log(`=== Parsed Data ===`);
      console.log(JSON.stringify(parsedData, null, 2));
      
      // 验证数据格式
      const validation = validateSchema(parsedData);
      if (!validation.valid) {
        console.warn(`${this.getAdapterName()} response validation errors:`, validation.errors);
        // 即使验证失败，也尝试返回数据（可能部分字段缺失）
      } else {
        console.log(`✓ Data validation passed`);
      }
      
      return parsedData;
    } catch (error) {
      console.error(`${this.getAdapterName()} analysis error:`, error);
      console.error(`Error details:`, {
        message: error.message,
        stack: error.stack
      });
      throw error;
    }
  }

  /**
   * 调用AI平台API（子类必须实现）
   * @param {string} brandName - 品牌名称
   * @param {string} prompt - 提示词
   * @returns {Promise<Object>} 原始API响应
   */
  async callAPI(brandName, prompt) {
    throw new Error('callAPI() must be implemented by subclass');
  }

  /**
   * 解析API响应（子类必须实现）
   * @param {Object} rawResponse - 原始API响应
   * @param {string} brandName - 品牌名称
   * @returns {Object} 符合Schema的数据
   */
  parseResponse(rawResponse, brandName) {
    throw new Error('parseResponse() must be implemented by subclass');
  }

  /**
   * 从文本中提取JSON
   * @param {string} text - 文本内容
   * @returns {Object|null} 解析后的JSON对象
   */
  extractJSONFromText(text) {
    if (!text) return null;

    // 尝试直接解析
    try {
      return JSON.parse(text);
    } catch (e) {
      // 尝试提取JSON块
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        try {
          return JSON.parse(jsonMatch[0]);
        } catch (e2) {
          console.error('Failed to parse JSON from text:', e2);
          return null;
        }
      }
    }

    return null;
  }

  /**
   * 获取系统提示词
   * @returns {string}
   */
  getSystemPrompt() {
    return '你是一个专业的品牌分析专家。请根据品牌信息，分析该品牌在各个AI平台中的可能收录情况。请严格按照提供的数据模型返回JSON格式的结果。';
  }
}

module.exports = BaseAIAdapter;

