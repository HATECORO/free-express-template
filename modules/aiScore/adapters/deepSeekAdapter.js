/**
 * DeepSeek适配器
 * 支持DeepSeek的模型
 */

const BaseAIAdapter = require('./baseAIAdapter');

class DeepSeekAdapter extends BaseAIAdapter {
  getAdapterName() {
    return 'DeepSeek';
  }

  getDefaultModel() {
    return 'deepseek-chat';
  }

  getDefaultBaseUrl() {
    return 'https://api.deepseek.com';
  }

  /**
   * 调用DeepSeek API
   * @param {string} brandName - 品牌名称
   * @param {string} prompt - 提示词
   * @returns {Promise<Object>} 原始API响应
   */
  async callAPI(brandName, prompt) {
    const url = `${this.baseUrl}/v1/chat/completions`;
    
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`
      },
      body: JSON.stringify({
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
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(`DeepSeek API error: ${data.error?.message || 'Unknown error'}`);
    }

    return data;
  }

  /**
   * 解析DeepSeek API响应
   * @param {Object} rawResponse - 原始API响应
   * @param {string} brandName - 品牌名称
   * @returns {Object} 符合Schema的数据
   */
  parseResponse(rawResponse, brandName) {
    if (!rawResponse.choices || rawResponse.choices.length === 0) {
      throw new Error('No response from DeepSeek');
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
    console.warn('DeepSeek returned non-JSON response, using fallback analysis');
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

module.exports = DeepSeekAdapter;

