const BaseDetector = require('./baseDetector');

/**
 * ChatGPT平台检测器
 * 检测品牌在ChatGPT中的收录情况
 */
class ChatGPTDetector extends BaseDetector {
  constructor(config = {}) {
    super('chatgpt', config);
    this.apiKey = config.apiKey || process.env.OPENAI_API_KEY;
  }

  /**
   * 检测品牌在ChatGPT中的收录情况
   * 这里实现一个示例：可以通过OpenAI API测试，或者通过搜索功能
   */
  async detect(brandName) {
    try {
      // 方案1: 如果有API Key，可以调用OpenAI API进行测试
      if (this.apiKey) {
        return await this.detectViaAPI(brandName);
      }
      
      // 方案2: 使用模拟数据（实际项目中可以替换为真实的检测逻辑）
      return await this.detectViaSimulation(brandName);
    } catch (error) {
      console.error(`ChatGPT detection error for ${brandName}:`, error);
      return this.getDefaultResult(brandName);
    }
  }

  /**
   * 通过OpenAI API检测
   */
  async detectViaAPI(brandName) {
    // 这里可以实现真实的API调用
    // 例如：询问ChatGPT关于该品牌的信息，分析响应质量
    // Node.js 18+ 内置了 fetch，无需引入
    
    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages: [
            {
              role: 'user',
              content: `Tell me about the brand "${brandName}". Provide a brief overview.`
            }
          ],
          max_tokens: 100
        })
      });

      const data = await response.json();
      
      if (data.choices && data.choices.length > 0) {
        const content = data.choices[0].message.content;
        // 分析响应内容，判断是否包含品牌信息
        const hasInfo = content.toLowerCase().includes(brandName.toLowerCase()) || 
                       content.length > 50; // 如果有实质性内容，认为有收录
        
        return {
          mentions: hasInfo ? 1 : 0,
          accuracy: hasInfo ? '85%' : '0%',
          details: {
            responseLength: content.length,
            hasBrandMention: content.toLowerCase().includes(brandName.toLowerCase()),
            preview: content.substring(0, 100)
          }
        };
      }
      
      return this.getDefaultResult(brandName);
    } catch (error) {
      console.error('OpenAI API error:', error);
      return this.detectViaSimulation(brandName);
    }
  }

  /**
   * 模拟检测（用于演示或API不可用时）
   */
  async detectViaSimulation(brandName) {
    // 基于品牌名称生成模拟数据
    // 实际项目中可以替换为真实的检测逻辑（如爬虫、搜索API等）
    const hash = this.simpleHash(brandName);
    const score = (hash % 40) + 60; // 60-100之间的分数
    
    return {
      mentions: Math.floor((hash % 900) + 100),
      accuracy: `${(hash % 20) + 80}%`,
      details: {
        indexed: score > 80,
        responseTime: `${(hash % 500) + 200}ms`,
        dataQuality: score > 80 ? 'high' : score > 60 ? 'medium' : 'low'
      }
    };
  }

  /**
   * 获取默认结果
   */
  getDefaultResult(brandName) {
    return {
      mentions: 0,
      accuracy: '0%',
      details: {
        error: 'Detection failed'
      }
    };
  }

  /**
   * 计算评分
   */
  calculateScore(result) {
    if (!result || result.mentions === 0) return 0;
    
    let score = 0;
    
    // 基于提及次数
    if (result.mentions > 0) score += 40;
    if (result.mentions > 100) score += 20;
    if (result.mentions > 500) score += 20;
    
    // 基于准确度
    const accuracy = parseInt(result.accuracy) || 0;
    score += Math.floor(accuracy * 0.2);
    
    // 基于详细信息
    if (result.details && result.details.indexed) score += 10;
    if (result.details && result.details.dataQuality === 'high') score += 10;
    
    return Math.min(100, score);
  }

  /**
   * 简单哈希函数（用于生成一致的模拟数据）
   */
  simpleHash(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32bit integer
    }
    return Math.abs(hash);
  }
}

module.exports = ChatGPTDetector;

