/**
 * AI平台适配器工厂
 * 用于创建和管理不同的AI平台适配器
 */

const OpenAIAdapter = require('./openAIAdapter');
const DeepSeekAdapter = require('./deepSeekAdapter');

/**
 * 支持的AI平台类型
 */
const ADAPTER_TYPES = {
  OPENAI: 'openai',
  DEEPSEEK: 'deepseek'
};

/**
 * 创建AI平台适配器
 * @param {string} type - 适配器类型（'openai' | 'deepseek'）
 * @param {Object} config - 配置对象
 * @param {string} config.apiKey - API密钥
 * @param {string} config.model - 模型名称（可选）
 * @param {string} config.baseUrl - API基础URL（可选，DeepSeek需要）
 * @returns {BaseAIAdapter} AI适配器实例
 */
function createAdapter(type, config = {}) {
  if (!type) {
    throw new Error('Adapter type is required');
  }

  const normalizedType = type.toLowerCase();

  switch (normalizedType) {
    case ADAPTER_TYPES.OPENAI:
      return new OpenAIAdapter(config);
    
    case ADAPTER_TYPES.DEEPSEEK:
      return new DeepSeekAdapter(config);
    
    default:
      throw new Error(`Unsupported adapter type: ${type}. Supported types: ${Object.values(ADAPTER_TYPES).join(', ')}`);
  }
}

/**
 * 从环境变量创建适配器
 * @param {string} preferredType - 优先使用的适配器类型（可选）
 * @returns {BaseAIAdapter|null} AI适配器实例，如果没有配置则返回null
 */
function createAdapterFromEnv(preferredType = null) {
  // 如果指定了优先类型，优先使用
  if (preferredType) {
    const normalizedType = preferredType.toLowerCase();
    const apiKey = getApiKeyForType(normalizedType);
    if (apiKey) {
      return createAdapter(normalizedType, {
        apiKey,
        baseUrl: getBaseUrlForType(normalizedType)
      });
    }
  }

  // 按优先级尝试：DeepSeek -> OpenAI
  const priorities = [ADAPTER_TYPES.DEEPSEEK, ADAPTER_TYPES.OPENAI];
  
  for (const type of priorities) {
    const apiKey = getApiKeyForType(type);
    if (apiKey) {
      return createAdapter(type, {
        apiKey,
        baseUrl: getBaseUrlForType(type)
      });
    }
  }

  return null;
}

/**
 * 获取指定类型的API密钥
 * @param {string} type - 适配器类型
 * @returns {string|null}
 */
function getApiKeyForType(type) {
  const normalizedType = type.toLowerCase();
  
  switch (normalizedType) {
    case ADAPTER_TYPES.OPENAI:
      return process.env.OPENAI_API_KEY || null;
    
    case ADAPTER_TYPES.DEEPSEEK:
      return process.env.DEEPSEEK_API_KEY || null;
    
    default:
      return null;
  }
}

/**
 * 获取指定类型的API基础URL
 * @param {string} type - 适配器类型
 * @returns {string|null}
 */
function getBaseUrlForType(type) {
  const normalizedType = type.toLowerCase();
  
  switch (normalizedType) {
    case ADAPTER_TYPES.DEEPSEEK:
      return process.env.DEEPSEEK_API_BASE_URL || 'https://api.deepseek.com';
    
    case ADAPTER_TYPES.OPENAI:
      return process.env.OPENAI_API_BASE_URL || 'https://api.openai.com';
    
    default:
      return null;
  }
}

/**
 * 获取所有可用的适配器类型
 * @returns {string[]} 可用的适配器类型列表
 */
function getAvailableAdapters() {
  const available = [];
  
  for (const type of Object.values(ADAPTER_TYPES)) {
    if (getApiKeyForType(type)) {
      available.push(type);
    }
  }
  
  return available;
}

module.exports = {
  createAdapter,
  createAdapterFromEnv,
  getAvailableAdapters,
  ADAPTER_TYPES
};

