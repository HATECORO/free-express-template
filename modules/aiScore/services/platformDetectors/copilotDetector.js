const BaseDetector = require('./baseDetector');

/**
 * Copilot平台检测器
 */
class CopilotDetector extends BaseDetector {
  constructor(config = {}) {
    super('copilot', config);
    this.apiKey = config.apiKey || process.env.MICROSOFT_COPILOT_API_KEY;
  }

  async detect(brandName) {
    try {
      if (this.apiKey) {
        return await this.detectViaAPI(brandName);
      }
      return await this.detectViaSimulation(brandName);
    } catch (error) {
      console.error(`Copilot detection error for ${brandName}:`, error);
      return this.getDefaultResult(brandName);
    }
  }

  async detectViaAPI(brandName) {
    // 实现Microsoft Copilot API调用
    return await this.detectViaSimulation(brandName);
  }

  async detectViaSimulation(brandName) {
    const hash = this.simpleHash(brandName + 'copilot');
    const score = (hash % 40) + 60;
    
    return {
      mentions: Math.floor((hash % 900) + 120),
      accuracy: `${(hash % 17) + 81}%`,
      details: {
        indexed: score > 80,
        responseTime: `${(hash % 450) + 220}ms`,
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

module.exports = CopilotDetector;

