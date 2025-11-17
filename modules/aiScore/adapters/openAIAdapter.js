/**
 * OpenAI适配器
 * 支持OpenAI的GPT模型（GPT-4, GPT-3.5等）
 */

const BaseAIAdapter = require('./baseAIAdapter');

class OpenAIAdapter extends BaseAIAdapter {
  constructor(config = {}) {
    super(config);
    // Azure OpenAI 配置
    this.endpoint = config.endpoint || null;
    this.deployment = config.deployment || null;
    this.apiVersion = config.apiVersion || '2024-12-01-preview';
    this.isAzure = !!(this.endpoint && this.deployment);
  }

  getAdapterName() {
    return this.isAzure ? 'Azure OpenAI' : 'OpenAI';
  }

  getDefaultModel() {
    return 'gpt-4o-mini';
  }

  getDefaultBaseUrl() {
    return 'https://api.openai.com';
  }

  /**
   * 调用OpenAI API（支持标准OpenAI和Azure OpenAI）
   * @param {string} brandName - 品牌名称
   * @param {string} prompt - 提示词
   * @returns {Promise<Object>} 原始API响应
   */
  async callAPI(brandName, prompt) {
    let url;
    let requestBody;
    
    if (this.isAzure) {
      // Azure OpenAI API 格式
      // {endpoint}/openai/deployments/{deployment}/chat/completions?api-version={api-version}
      const endpoint = this.endpoint.endsWith('/') ? this.endpoint.slice(0, -1) : this.endpoint;
      url = `${endpoint}/openai/deployments/${this.deployment}/chat/completions?api-version=${this.apiVersion}`;
      requestBody = {
        messages: [
          {
            role: 'system',
            content: this.getSystemPrompt()
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 4000,
        response_format: { type: 'json_object' } // 要求返回JSON格式
      };
    } else {
      // 标准 OpenAI API 格式
      url = `${this.baseUrl}/v1/chat/completions`;
      requestBody = {
        model: this.model,
        messages: [
          {
            role: 'system',
            content: this.getSystemPrompt()
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 4000,
        response_format: { type: 'json_object' } // 要求返回JSON格式
      };
    }
    
    // 构建 headers
    const headers = {
      'Content-Type': 'application/json'
    };
    
    if (this.isAzure) {
      // Azure OpenAI 使用 api-key header
      headers['api-key'] = this.apiKey;
    } else {
      // 标准 OpenAI 使用 Bearer token
      headers['Authorization'] = `Bearer ${this.apiKey}`;
    }
    
    console.log(`=== ${this.isAzure ? 'Azure OpenAI' : 'OpenAI'} API Request ===`);
    console.log(`URL: ${url}`);
    console.log(`Method: POST`);
    console.log(`Headers:`, { ...headers, 'api-key': headers['api-key'] ? '***' : undefined, 'Authorization': headers['Authorization'] ? '***' : undefined });
    console.log(`Request Body:`, JSON.stringify(requestBody, null, 2));
    
    const response = await fetch(url, {
      method: 'POST',
      headers: headers,
      body: JSON.stringify(requestBody)
    });

    console.log(`=== ${this.isAzure ? 'Azure OpenAI' : 'OpenAI'} API Response ===`);
    console.log(`Status: ${response.status} ${response.statusText}`);
    
    const data = await response.json();
    console.log(`Response Data:`, JSON.stringify(data, null, 2));

    if (!response.ok) {
      console.error(`API Error Details:`, data);
      throw new Error(`OpenAI API error: ${data.error?.message || 'Unknown error'}`);
    }

    return data;
  }

  /**
   * 解析OpenAI API响应
   * @param {Object} rawResponse - 原始API响应
   * @param {string} brandName - 品牌名称
   * @returns {Object} 符合Schema的数据
   */
  parseResponse(rawResponse, brandName) {
    if (!rawResponse.choices || rawResponse.choices.length === 0) {
      throw new Error('No response from OpenAI');
    }

    const content = rawResponse.choices[0].message.content;
    
    // 尝试提取JSON
    const parsed = this.extractJSONFromText(content);
    
    if (parsed) {
      // 验证是否包含必要字段
      if (parsed.aiPlatforms || parsed.brandInfo || parsed.visibility) {
        return parsed;
      }
    }
    
    // 如果无法解析JSON，尝试从文本中提取关键信息
    console.warn('OpenAI returned non-JSON response, using fallback analysis');
    return this.extractInfoFromText(content, brandName);
  }

  /**
   * 从文本中提取信息（当API返回非JSON格式时）
   * @param {string} text - 文本内容
   * @param {string} brandName - 品牌名称
   * @returns {Object} 符合Schema的数据
   */
  extractInfoFromText(text, brandName) {
    // 尝试从文本中提取数字评分
    const popularityMatch = text.match(/popularity[:\s]+(\d+)/i);
    const visibilityMatch = text.match(/visibility[:\s]+(\d+)/i);
    const onlineMatch = text.match(/online[:\s]+(\d+)/i);
    
    const popularity = popularityMatch ? parseInt(popularityMatch[1]) : 5;
    const visibility = visibilityMatch || onlineMatch ? parseInt((visibilityMatch || onlineMatch)[1]) : 5;
    
    // 检查文本中是否提到各平台
    const platforms = {
      chatgpt: /chatgpt|openai/i.test(text),
      claude: /claude|anthropic/i.test(text),
      gemini: /gemini|google/i.test(text),
      perplexity: /perplexity/i.test(text),
      copilot: /copilot|microsoft/i.test(text)
    };
    
    return {
      brandInfo: {
        name: brandName,
        industry: 'Unknown',
        popularity: popularity,
        description: `品牌分析结果：${text.substring(0, 200)}`
      },
      visibility: {
        onlinePresence: visibility,
        mediaCoverage: visibility,
        searchVolume: visibility,
        socialMedia: Math.max(1, visibility - 1),
        aiCitations: visibility,
        mediaImpact: visibility,
        coverage: visibility,
        data: {}
      },
      aiPlatforms: Object.keys(platforms).reduce((acc, key) => {
        acc[key] = {
          likelyIndexed: platforms[key] || popularity > 5,
          confidence: platforms[key] ? 80 : Math.min(70, popularity * 10),
          reason: platforms[key] ? '平台在分析中被提及' : '基于品牌知名度估算'
        };
        return acc;
      }, {}),
      competitors: []
    };
  }
}

module.exports = OpenAIAdapter;

