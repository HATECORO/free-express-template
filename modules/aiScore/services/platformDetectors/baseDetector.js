/**
 * AI平台检测器基类
 * 所有平台检测器都应该继承这个基类
 */
class BaseDetector {
  constructor(platformName, config = {}) {
    this.platformName = platformName;
    this.config = config;
  }

  /**
   * 检测品牌/关键词在该平台中的收录情况
   * @param {string} brandName - 品牌名称或关键词
   * @returns {Promise<Object>} 检测结果
   */
  async detect(brandName) {
    throw new Error('detect method must be implemented by subclass');
  }

  /**
   * 计算评分 (0-100)
   * @param {Object} detectionResult - 检测结果
   * @returns {number} 评分
   */
  calculateScore(detectionResult) {
    throw new Error('calculateScore method must be implemented by subclass');
  }

  /**
   * 格式化检测结果
   * @param {Object} rawResult - 原始检测结果
   * @returns {Object} 格式化后的结果
   */
  formatResult(rawResult) {
    return {
      platform: this.platformName,
      score: this.calculateScore(rawResult),
      status: this.getStatus(rawResult),
      mentions: rawResult.mentions || 0,
      lastUpdated: new Date().toISOString(),
      accuracy: rawResult.accuracy || '0%',
      details: rawResult.details || {}
    };
  }

  /**
   * 获取状态 (indexed/partial/not-indexed)
   * @param {Object} result - 检测结果
   * @returns {string} 状态
   */
  getStatus(result) {
    const score = this.calculateScore(result);
    if (score >= 80) return 'indexed';
    if (score >= 60) return 'partial';
    return 'not-indexed';
  }
}

module.exports = BaseDetector;

