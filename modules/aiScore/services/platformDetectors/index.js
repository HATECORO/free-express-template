const ChatGPTDetector = require('./chatgptDetector');
const ClaudeDetector = require('./claudeDetector');
const GeminiDetector = require('./geminiDetector');
const PerplexityDetector = require('./perplexityDetector');
const CopilotDetector = require('./copilotDetector');

/**
 * 平台检测器工厂
 */
class DetectorFactory {
  constructor(config = {}) {
    this.detectors = {
      chatgpt: new ChatGPTDetector(config.chatgpt || {}),
      claude: new ClaudeDetector(config.claude || {}),
      gemini: new GeminiDetector(config.gemini || {}),
      perplexity: new PerplexityDetector(config.perplexity || {}),
      copilot: new CopilotDetector(config.copilot || {})
    };
  }

  /**
   * 获取所有检测器
   */
  getAllDetectors() {
    return Object.values(this.detectors);
  }

  /**
   * 获取指定平台的检测器
   */
  getDetector(platformName) {
    return this.detectors[platformName.toLowerCase()];
  }

  /**
   * 检测所有平台
   */
  async detectAll(brandName) {
    const results = {};
    const promises = Object.entries(this.detectors).map(async ([key, detector]) => {
      try {
        const rawResult = await detector.detect(brandName);
        results[key] = detector.formatResult(rawResult);
      } catch (error) {
        console.error(`Error detecting ${key}:`, error);
        results[key] = detector.formatResult(detector.getDefaultResult(brandName));
      }
    });

    await Promise.all(promises);
    return results;
  }
}

module.exports = {
  DetectorFactory,
  ChatGPTDetector,
  ClaudeDetector,
  GeminiDetector,
  PerplexityDetector,
  CopilotDetector
};

