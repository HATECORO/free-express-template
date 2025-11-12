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
      "aiMentions": "AI提及次数（在AI训练数据或知识库中被提及的估计次数，如：约 15,000+ 次）",
      "aiCitations": "AI引用频率（在AI回答中被引用的频率，如：高频/中频/低频）",
      "knowledgeGraphCoverage": "知识图谱覆盖度（在AI知识图谱中的覆盖程度，如：高/中/低）",
      "realTimeRetrieval": "实时检索能力（AI能否实时检索到该品牌信息，如：支持/部分支持/不支持）",
      "multilingualSupport": "多语言AI支持（在不同语言的AI模型中的表现，如：5种语言/3种语言）",
      "aiAccuracy": "AI回答准确性（AI回答关于该品牌问题的准确性评分，如：85%）",
      "indexedPlatforms": "已索引平台数（在多少个AI平台中被索引，如：5/5）"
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
  },
  "competitors": [
    {
      "name": "竞品1名称",
      "industry": "所属行业",
      "aiScore": AI收录评分(0-100的整数),
      "description": "竞品简要描述",
      "visibility": {
        "onlinePresence": 在线存在感评分(1-10的整数),
        "mediaCoverage": 媒体报道评分(1-10的整数),
        "searchVolume": 搜索量评分(1-10的整数),
        "socialMedia": 社交媒体活跃度评分(1-10的整数)
      }
    },
    {
      "name": "竞品2名称",
      "industry": "所属行业",
      "aiScore": AI收录评分(0-100的整数),
      "description": "竞品简要描述",
      "visibility": {
        "onlinePresence": 在线存在感评分(1-10的整数),
        "mediaCoverage": 媒体报道评分(1-10的整数),
        "searchVolume": 搜索量评分(1-10的整数),
        "socialMedia": 社交媒体活跃度评分(1-10的整数)
      }
    }
  ]
}

重要提示：
1. 所有评分字段必须是整数，不要带引号
2. likelyIndexed必须是布尔值true或false，不要带引号
3. confidence必须是0-100之间的整数
4. competitors数组必须包含2个竞品，每个竞品需要提供name、industry、aiScore和description
5. 如果某些数据不可用，可以使用null或空字符串
6. 请确保返回的是有效的JSON格式，可以直接被JSON.parse解析`;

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
 * 生成默认竞品数据（当没有GPT分析时）
 */
function generateDefaultCompetitors(brandName) {
  const hash = simpleHash(brandName);
  const competitors = [];
  
  // 生成2个模拟竞品
  for (let i = 1; i <= 2; i++) {
    const competitorHash = simpleHash(brandName + 'competitor' + i);
    const score = (competitorHash % 30) + 70; // 70-100之间的分数
    
    competitors.push({
      name: `竞品${i}`,
      industry: '相关行业',
      aiScore: score,
      description: `这是基于品牌名称生成的模拟竞品${i}数据`
    });
  }
  
  return competitors;
}

/**
 * 生成默认AI可见度数据（当没有GPT分析时）
 */
function generateDefaultVisibilityData(brandName, platformResults) {
  const hash = simpleHash(brandName);
  
  // 基于平台结果计算已索引平台数
  const indexedCount = Object.values(platformResults).filter(p => p.status === 'indexed').length;
  const totalPlatforms = Object.keys(platformResults).length;
  const totalMentions = Object.values(platformResults).reduce((sum, p) => sum + (p.mentions || 0), 0);
  const avgScore = Object.values(platformResults).reduce((sum, p) => sum + (p.score || 0), 0) / totalPlatforms;
  
  // 基于分数和提及次数生成AI相关数据
  const aiMentions = Math.round(totalMentions * 0.1 + (hash % 5000)); // 基于总提及次数估算
  const citationLevel = avgScore >= 80 ? '高频' : avgScore >= 60 ? '中频' : '低频';
  const knowledgeGraphLevel = indexedCount >= 4 ? '高' : indexedCount >= 2 ? '中' : '低';
  const realTimeSupport = indexedCount >= 3 ? '支持' : indexedCount >= 1 ? '部分支持' : '不支持';
  const languageCount = indexedCount >= 4 ? '5种语言（英语、中文、西班牙语、法语、德语）' : indexedCount >= 2 ? '3种语言（英语、中文、西班牙语）' : '1-2种语言';
  const accuracy = Math.min(95, Math.max(70, Math.round(avgScore * 0.9 + (hash % 10))));
  
  return {
    onlinePresence: Math.min(10, Math.max(1, Math.round(avgScore / 10))),
    mediaCoverage: Math.min(10, Math.max(1, Math.round(avgScore / 10) - 1)),
    searchVolume: Math.min(10, Math.max(1, Math.round(avgScore / 10))),
    socialMedia: Math.min(10, Math.max(1, Math.round(avgScore / 10) - 2)),
    data: {
      indexedPlatforms: `${indexedCount}/${totalPlatforms}`,
      aiMentions: `约 ${aiMentions.toLocaleString()}+ 次`,
      aiCitations: citationLevel,
      knowledgeGraphCoverage: knowledgeGraphLevel,
      realTimeRetrieval: realTimeSupport,
      multilingualSupport: languageCount,
      aiAccuracy: `${accuracy}%`
    }
  };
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
  generateDefaultPlatformData,
  generateDefaultCompetitors,
  generateDefaultVisibilityData
};

