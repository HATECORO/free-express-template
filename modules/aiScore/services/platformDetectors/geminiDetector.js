const BaseDetector = require('./baseDetector');

/**
 * Gemini平台检测器
 */
class GeminiDetector extends BaseDetector {
  constructor(config = {}) {
    super('gemini', config);
    this.apiKey = config.apiKey || process.env.GOOGLE_AI_API_KEY;
  }

  async detect(brandName) {
    try {
      if (this.apiKey) {
        return await this.detectViaAPI(brandName);
      }
      return await this.detectViaSimulation(brandName);
    } catch (error) {
      console.error(`Gemini detection error for ${brandName}:`, error);
      return this.getDefaultResult(brandName);
    }
  }

  async detectViaAPI(brandName) {
    // 实现Google Gemini API调用
    return await this.detectViaSimulation(brandName);
  }

  async detectViaSimulation(brandName) {
    const hash = this.simpleHash(brandName + 'gemini');
    const score = (hash % 40) + 60;
    
    return {
      mentions: Math.floor((hash % 1000) + 200),
      accuracy: `${(hash % 18) + 80}%`,
      details: {
        indexed: score > 80,
        responseTime: `${(hash % 350) + 180}ms`,
        dataQuality: score > 80 ? 'high' : score > 60 ? 'medium' : 'low'
      }
    };
  }

  getDefaultResult(brandName) {
    return {
      mentions: 0,
      accuracy: '0%',
      details: { error: 'Detection failed' }
    };
  }

  calculateScore(result) {
    if (!result || result.mentions === 0) return 0;
    
    let score = 0;
    if (result.mentions > 0) score += 40;
    if (result.mentions > 100) score += 20;
    if (result.mentions > 500) score += 20;
    
    const accuracy = parseInt(result.accuracy) || 0;
    score += Math.floor(accuracy * 0.2);
    
    if (result.details && result.details.indexed) score += 10;
    if (result.details && result.details.dataQuality === 'high') score += 10;
    
    return Math.min(100, score);
  }

  simpleHash(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash;
    }
    return Math.abs(hash);
  }
}

module.exports = GeminiDetector;

