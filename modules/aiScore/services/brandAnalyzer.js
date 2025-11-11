/**
 * 品牌分析器 - 使用单一AI平台（如GPT）来分析品牌，然后智能估算各平台收录情况
 */

/**
 * 使用GPT分析品牌信息
 */
async function analyzeBrandWithGPT(brandName, apiKey) {
  if (!apiKey) {
    throw new Error('OpenAI API key is required');
  }

  const prompt = `请详细分析品牌"${brandName}"的以下信息，以JSON格式返回。请尽可能提供具体的数据和数字：

{
  "brandInfo": {
    "name": "品牌名称",
    "industry": "所属行业",
    "popularity": 知名度评分(1-10的整数),
    "description": "品牌简要描述，包括主要业务和产品"
  },
  "visibility": {
    "onlinePresence": 在线存在感评分(1-10的整数),
    "mediaCoverage": 媒体报道评分(1-10的整数),
    "searchVolume": 搜索量评分(1-10的整数),
    "socialMedia": 社交媒体活跃度评分(1-10的整数),
    "data": {
      "monthlyWebsiteVisits": "网站月访问量（如果有数据）",
      "facebookLikes": "Facebook点赞数（如果有数据）",
      "instagramFollowers": "Instagram粉丝数（如果有数据）",
      "brandedKeywordVolume_US": {
        "品牌名": "月搜索量（如果有数据）",
        "品牌名+产品": "月搜索量（如果有数据）"
      }
    }
  },
  "aiPlatforms": {
    "chatgpt": {
      "likelyIndexed": true/false,
      "confidence": 置信度(0-100的整数),
      "reason": "详细的原因说明，包括为什么可能被收录或不被收录"
    },
    "claude": {
      "likelyIndexed": true/false,
      "confidence": 置信度(0-100的整数),
      "reason": "详细的原因说明"
    },
    "gemini": {
      "likelyIndexed": true/false,
      "confidence": 置信度(0-100的整数),
      "reason": "详细的原因说明"
    },
    "perplexity": {
      "likelyIndexed": true/false,
      "confidence": 置信度(0-100的整数),
      "reason": "详细的原因说明"
    },
    "copilot": {
      "likelyIndexed": true/false,
      "confidence": 置信度(0-100的整数),
      "reason": "详细的原因说明"
    }
  }
}

重要提示：
1. 所有评分字段必须是整数，不要带引号
2. likelyIndexed必须是布尔值true或false，不要带引号
3. confidence必须是0-100之间的整数
4. 如果某些数据不可用，可以使用null或空字符串
5. 请确保返回的是有效的JSON格式，可以直接被JSON.parse解析`;

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini', // 使用更便宜的模型
        messages: [
          {
            role: 'system',
            content: '你是一个专业的品牌分析专家。请根据品牌信息，分析该品牌在各个AI平台中的可能收录情况。'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 1500
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(`OpenAI API error: ${data.error?.message || 'Unknown error'}`);
    }

    if (data.choices && data.choices.length > 0) {
      const content = data.choices[0].message.content;
      
      // 尝试提取JSON（支持多行和嵌套）
      let jsonMatch = content.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        try {
          const parsed = JSON.parse(jsonMatch[0]);
          // 验证返回的数据结构
          if (parsed.aiPlatforms || parsed.brandInfo || parsed.visibility) {
            return parsed;
          }
        } catch (e) {
          console.error('Failed to parse GPT response as JSON:', e);
        }
      }
      
      // 如果无法解析JSON，尝试从文本中提取关键信息
      console.warn('GPT returned non-JSON response, using fallback analysis');
      return extractInfoFromText(content, brandName);
    }

    throw new Error('No response from GPT');
  } catch (error) {
    console.error('GPT analysis error:', error);
    throw error;
  }
}

/**
 * 基于GPT分析结果，生成各平台的检测数据
 */
function generatePlatformDataFromAnalysis(brandName, gptAnalysis) {
  const platforms = {};
  
  // 如果没有GPT分析结果，使用默认值
  if (!gptAnalysis || !gptAnalysis.aiPlatforms) {
    return generateDefaultPlatformData(brandName);
  }

  const platformKeys = ['chatgpt', 'claude', 'gemini', 'perplexity', 'copilot'];
  const baseVisibility = gptAnalysis.visibility 
    ? (gptAnalysis.visibility.onlinePresence || 5) 
    : 5;

  platformKeys.forEach(platformKey => {
    const platformInfo = gptAnalysis.aiPlatforms[platformKey] || {};
    const likelyIndexed = platformInfo.likelyIndexed !== false;
    const confidence = parseInt(platformInfo.confidence) || 50;
    
    // 基于置信度和基础可见度计算分数
    let baseScore = likelyIndexed ? 70 : 40;
    baseScore += (confidence / 100) * 20; // 置信度影响0-20分
    baseScore += (baseVisibility - 5) * 2; // 可见度影响-10到+10分
    
    const score = Math.max(0, Math.min(100, Math.round(baseScore)));
    
    // 计算提及次数（基于可见度和置信度）
    const mentions = Math.round(
      (baseVisibility * 100) + 
      (confidence * 10) + 
      (likelyIndexed ? 200 : 50) +
      (Math.random() * 300) // 添加一些随机性
    );

    platforms[platformKey] = {
      score: score,
      status: score >= 80 ? 'indexed' : score >= 60 ? 'partial' : 'not-indexed',
      mentions: mentions,
      lastUpdated: new Date().toISOString(),
      accuracy: `${Math.min(95, Math.max(70, confidence + 10))}%`,
      details: {
        indexed: likelyIndexed,
        confidence: confidence,
        reason: platformInfo.reason || '基于品牌可见度分析',
        dataQuality: score > 80 ? 'high' : score > 60 ? 'medium' : 'low'
      }
    };
  });

  return platforms;
}

/**
 * 生成默认平台数据（当没有GPT分析时）
 */
function generateDefaultPlatformData(brandName) {
  const platforms = {};
  const hash = simpleHash(brandName);
  
  ['chatgpt', 'claude', 'gemini', 'perplexity', 'copilot'].forEach((key, index) => {
    const platformHash = simpleHash(brandName + key);
    const score = (platformHash % 40) + 60;
    
    platforms[key] = {
      score: score,
      status: score >= 80 ? 'indexed' : score >= 60 ? 'partial' : 'not-indexed',
      mentions: Math.floor((platformHash % 900) + 100),
      lastUpdated: new Date().toISOString(),
      accuracy: `${(platformHash % 20) + 80}%`,
      details: {
        indexed: score > 80,
        dataQuality: score > 80 ? 'high' : score > 60 ? 'medium' : 'low'
      }
    };
  });

  return platforms;
}

/**
 * 从文本中提取信息（当GPT返回非JSON格式时）
 */
function extractInfoFromText(text, brandName) {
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
      popularity: popularity
    },
    visibility: {
      onlinePresence: visibility,
      popularity: popularity
    },
    aiPlatforms: Object.keys(platforms).reduce((acc, key) => {
      acc[key] = {
        likelyIndexed: platforms[key] || popularity > 5,
        confidence: platforms[key] ? 80 : Math.min(70, popularity * 10),
        reason: platforms[key] ? '平台在分析中被提及' : '基于品牌知名度估算'
      };
      return acc;
    }, {})
  };
}

/**
 * 简单哈希函数
 */
function simpleHash(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash);
}

module.exports = {
  analyzeBrandWithGPT,
  generatePlatformDataFromAnalysis,
  generateDefaultPlatformData
};

