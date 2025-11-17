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
 * @param {string} config.endpoint - Azure OpenAI endpoint（可选）
 * @param {string} config.deployment - Azure OpenAI deployment（可选）
 * @param {string} config.apiVersion - Azure OpenAI API version（可选）
 * @returns {BaseAIAdapter} AI适配器实例
 */
function createAdapter(type, config = {}) {
  if (!type) {
    throw new Error('Adapter type is required');
  }

  const normalizedType = type.toLowerCase();

  switch (normalizedType) {
    case ADAPTER_TYPES.OPENAI:
      // 如果配置了 Azure OpenAI，使用 Azure 配置
      if (isAzureOpenAIConfigured() && !config.endpoint) {
        const azureConfig = getAzureOpenAIConfig();
        return new OpenAIAdapter({
          ...config,
          ...azureConfig
        });
      }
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

  // 按优先级尝试：DeepSeek -> OpenAI (Azure OpenAI 优先)
  const priorities = [ADAPTER_TYPES.DEEPSEEK, ADAPTER_TYPES.OPENAI];
  
  for (const type of priorities) {
    const apiKey = getApiKeyForType(type);
    if (apiKey) {
      const config = {
        apiKey
      };
      
      // 如果是 OpenAI 且配置了 Azure，使用 Azure 配置
      if (type === ADAPTER_TYPES.OPENAI && isAzureOpenAIConfigured()) {
        const azureConfig = getAzureOpenAIConfig();
        Object.assign(config, azureConfig);
      } else {
        const baseUrl = getBaseUrlForType(type);
        if (baseUrl) {
          config.baseUrl = baseUrl;
        }
      }
      
      return createAdapter(type, config);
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
      // 优先检查 Azure OpenAI 配置
      if (process.env.AZURE_OPENAI_API_KEY && process.env.AZURE_OPENAI_ENDPOINT && process.env.AZURE_OPENAI_DEPLOYMENT) {
        return process.env.AZURE_OPENAI_API_KEY;
      }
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
      // 如果配置了 Azure OpenAI，返回 null（使用 endpoint 而不是 baseUrl）
      if (process.env.AZURE_OPENAI_ENDPOINT) {
        return null;
      }
      return process.env.OPENAI_API_BASE_URL || 'https://api.openai.com';
    
    default:
      return null;
  }
}

/**
 * 检查是否配置了 Azure OpenAI
 * @returns {boolean}
 */
function isAzureOpenAIConfigured() {
  return !!(process.env.AZURE_OPENAI_API_KEY && 
            process.env.AZURE_OPENAI_ENDPOINT && 
            process.env.AZURE_OPENAI_DEPLOYMENT);
}

/**
 * 获取 Azure OpenAI 配置
 * @returns {Object|null}
 */
function getAzureOpenAIConfig() {
  if (!isAzureOpenAIConfigured()) {
    return null;
  }
  
  return {
    apiKey: process.env.AZURE_OPENAI_API_KEY,
    endpoint: process.env.AZURE_OPENAI_ENDPOINT,
    deployment: process.env.AZURE_OPENAI_DEPLOYMENT,
    apiVersion: process.env.AZURE_OPENAI_API_VERSION || '2024-12-01-preview'
  };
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
  isAzureOpenAIConfigured,
  getAzureOpenAIConfig,
  ADAPTER_TYPES
};

