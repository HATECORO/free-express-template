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

  const prompt = `请详细分析品牌"${brandName}"的以下信息，以JSON格式返回。请尽可能提供具体的数据和数字，而不是简单的"高/中/低"：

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
    "aiCitations": AI引用量评分(1-10的整数),
    "mediaImpact": Media影响度评分(1-10的整数),
    "coverage": 覆盖度评分(1-10的整数),
    "data": {
      "monthlySearchVolume": "月搜索量（具体数字，如：14,800次/月）",
      "seoScore": "SEO表现评分(0-100的整数)",
      "websiteTraffic": "网站月访问量（具体数字，如：470,000-830,000次）",
      "socialMediaFollowers": "社交媒体总粉丝数（具体数字，如：93,400人）",
      "aiMentions": "AI提及次数（在AI训练数据或知识库中被提及的估计次数，如：约 15,000+ 次）",
      "aiCitations": "AI引用频率（在AI回答中被引用的频率，如：高频/中频/低频）",
      "knowledgeGraphCoverage": "知识图谱覆盖度（在AI知识图谱中的覆盖程度，如：高/中/低）",
      "realTimeRetrieval": "实时检索能力（AI能否实时检索到该品牌信息，如：支持/部分支持/不支持）",
      "multilingualSupport": "多语言AI支持（在不同语言的AI模型中的表现，如：5种语言/3种语言）",
      "aiAccuracy": "AI回答准确性（AI回答关于该品牌问题的准确性评分，如：85%）",
      "indexedPlatforms": "已索引平台数（在多少个AI平台中被索引，如：5/5）",
      "monthlyCitations": "近一个月AI引用次数（具体数字，如：约 15,000+ 次）",
      "websiteUrl": "官网地址（完整URL，如：https://www.example.com）",
      "hasWebsite": true/false（AI是否收录官网）,
      "socialMediaAccounts": [
        {
          "platform": "平台名称（如：Twitter、Facebook、LinkedIn、Instagram等）",
          "url": "账号链接（完整URL）",
          "followers": "粉丝数（具体数字，如：50,000人）"
        }
      ],
      "blogInfo": {
        "url": "最新博客文章链接（完整URL）",
        "title": "最新博客文章标题",
        "date": "发布日期（如：2024-01-15）"
      },
      "hasBlog": true/false（Blog是否被检索到）
    }
  },
  "customerEngagement": {
    "rating": 用户评分(1-10的整数),
    "reviewCount": "用户评论总数（具体数字，如：12,500条评论）",
    "averageRating": "平均评分（如：4.5/5.0）",
    "responseRate": "品牌回复率（如：85%）",
    "engagementScore": 用户参与度评分(1-10的整数),
    "data": {
      "totalReviews": "总评论数（具体数字）",
      "positiveRate": "好评率（如：92%）",
      "responseTime": "平均回复时间（如：24小时内）",
      "interactionFrequency": "互动频率（如：每日发布2-3条内容）"
    }
  },
  "contentQuality": {
    "score": 内容质量评分(1-10的整数),
    "diversity": 内容多样性评分(1-10的整数),
    "freshness": 内容新鲜度评分(1-10的整数),
    "data": {
      "contentVolume": "内容发布量（如：每月发布50篇文章）",
      "contentTypes": "内容类型数量（如：文章、视频、图片、播客等5种类型）",
      "updateFrequency": "更新频率（如：每周更新3次）",
      "qualityScore": "内容质量评分(0-100的整数)",
      "seoOptimization": "SEO优化程度(0-100的整数)"
    }
  },
  "trustworthiness": {
    "score": 信任度评分(1-10的整数),
    "certifications": "认证数量（具体数字，如：5项认证）",
    "awards": "获奖数量（具体数字，如：12个奖项）",
    "data": {
      "certificationList": "认证列表（如：ISO 9001、CE认证、FCC认证等）",
      "awardList": "主要奖项（如：行业最佳品牌奖、创新产品奖等）",
      "yearsInBusiness": "成立年限（如：15年）",
      "trustScore": "信任度评分(0-100的整数)",
      "verificationStatus": "验证状态（如：已认证、已验证等）"
    }
  },
  "geographicReach": {
    "domesticScore": 国内市场覆盖度评分(1-10的整数),
    "internationalScore": 国际市场覆盖度评分(1-10的整数),
    "data": {
      "domesticMarkets": "国内市场数量（如：覆盖全国30个省市）",
      "internationalMarkets": "国际市场数量（如：覆盖50个国家）",
      "crossBorderEcommerce": "跨境电商表现评分(0-100的整数)",
      "marketCoverage": "市场覆盖率（如：北美市场覆盖率85%）",
      "distributionChannels": "分销渠道数量（如：15个主要渠道）"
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
        "socialMedia": 社交媒体活跃度评分(1-10的整数),
        "aiCitations": AI引用量评分(1-10的整数),
        "mediaImpact": Media影响度评分(1-10的整数),
        "coverage": 覆盖度评分(1-10的整数)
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
        "socialMedia": 社交媒体活跃度评分(1-10的整数),
        "aiCitations": AI引用量评分(1-10的整数),
        "mediaImpact": Media影响度评分(1-10的整数),
        "coverage": 覆盖度评分(1-10的整数)
      }
    }
  ]
}

重要提示：
1. 所有评分字段必须是整数，不要带引号
2. likelyIndexed必须是布尔值true或false，不要带引号
3. confidence必须是0-100之间的整数
4. competitors数组必须包含2个竞品，每个竞品需要提供name、industry、aiScore和description
5. 所有数据字段请提供具体数值，避免使用"高/中/低"等模糊描述
6. 如果某些数据不可用，可以使用null或空字符串，但尽量提供估算值
7. 请确保返回的是有效的JSON格式，可以直接被JSON.parse解析`;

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
      name: `Competitor ${i}`,
      industry: 'Related Industry',
      aiScore: score,
      description: `This is a simulated competitor ${i} data generated based on the brand name`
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
  const aiMentions = Math.round(totalMentions * 0.1 + (hash % 5000));
  const monthlySearchVolume = Math.round((hash % 50000) + 5000);
  const websiteTraffic = Math.round((hash % 500000) + 100000);
  const socialMediaFollowers = Math.round((hash % 100000) + 10000);
  const seoScore = Math.min(100, Math.max(50, Math.round(avgScore * 0.9 + (hash % 20))));
  
  const citationLevel = avgScore >= 80 ? 'HIGH' : avgScore >= 60 ? 'MEDIUM' : 'LOW';
  const knowledgeGraphLevel = indexedCount >= 4 ? 'HIGH' : indexedCount >= 2 ? 'MEDIUM' : 'LOW';
  const realTimeSupport = indexedCount >= 3 ? 'SUPPORTED' : indexedCount >= 1 ? 'PARTIALLY SUPPORTED' : 'NOT SUPPORTED';
  const languageCount = indexedCount >= 4 ? '5 languages (English, Chinese, Spanish, French, German)' : indexedCount >= 2 ? '3 languages (English, Chinese, Spanish)' : '1-2 languages';
  const accuracy = Math.min(95, Math.max(70, Math.round(avgScore * 0.9 + (hash % 10))));
  
  // Calculate 3 dimensions for radar chart: AI Citations, Media Impact, Coverage
  const aiCitations = Math.min(10, Math.max(1, Math.round(avgScore / 10) + 1));
  const mediaImpact = Math.min(10, Math.max(1, Math.round(avgScore / 10) - 1));
  const coverage = Math.min(10, Math.max(1, Math.round(avgScore / 10)));
  
  return {
    // Keep old fields for backward compatibility
    onlinePresence: aiCitations,
    mediaCoverage: mediaImpact,
    searchVolume: coverage,
    socialMedia: Math.min(10, Math.max(1, Math.round(avgScore / 10) - 2)),
    // New 3 dimensions for radar chart
    aiCitations: aiCitations,
    mediaImpact: mediaImpact,
    coverage: coverage,
    data: {
      indexedPlatforms: `${indexedCount}/${totalPlatforms}`,
      monthlySearchVolume: `${monthlySearchVolume.toLocaleString()}次/月`,
      seoScore: seoScore,
      websiteTraffic: `${websiteTraffic.toLocaleString()}-${(websiteTraffic * 1.5).toLocaleString()}次/月`,
      socialMediaFollowers: `${socialMediaFollowers.toLocaleString()}人`,
      aiMentions: `约 ${aiMentions.toLocaleString()}+ 次`,
      aiCitations: citationLevel,
      knowledgeGraphCoverage: knowledgeGraphLevel,
      realTimeRetrieval: realTimeSupport,
      multilingualSupport: languageCount,
      aiAccuracy: `${accuracy}%`,
      dailyCitations: `约 ${Math.round(aiMentions / 30).toLocaleString()}+ 次/天`,
      exposure: citationLevel,
      monthlyCitations: `约 ${aiMentions.toLocaleString()}+ 次`,
      websiteUrl: `https://www.${brandName.toLowerCase().replace(/\s+/g, '')}.com`,
      hasWebsite: indexedCount >= 3,
      socialMediaAccounts: indexedCount >= 3 ? [
        {
          platform: 'Twitter',
          url: `https://twitter.com/${brandName.toLowerCase().replace(/\s+/g, '')}`,
          followers: `${Math.round((hash % 50000) + 10000).toLocaleString()}人`
        },
        {
          platform: 'LinkedIn',
          url: `https://www.linkedin.com/company/${brandName.toLowerCase().replace(/\s+/g, '-')}`,
          followers: `${Math.round((hash % 30000) + 5000).toLocaleString()}人`
        }
      ] : [],
      blogInfo: indexedCount >= 4 ? {
        url: `https://www.${brandName.toLowerCase().replace(/\s+/g, '')}.com/blog/latest`,
        title: `${brandName}最新动态与行业洞察`,
        date: new Date(Date.now() - (hash % 30) * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
      } : null,
      hasBlog: indexedCount >= 4
    }
  };
}

/**
 * 生成默认用户参与度数据
 */
function generateDefaultCustomerEngagement(brandName, platformResults) {
  const hash = simpleHash(brandName);
  const avgScore = Object.values(platformResults).reduce((sum, p) => sum + (p.score || 0), 0) / Object.keys(platformResults).length;
  
  const totalReviews = Math.round((hash % 20000) + 1000);
  const positiveRate = Math.min(98, Math.max(75, Math.round(avgScore * 0.9 + (hash % 15))));
  const responseRate = Math.min(95, Math.max(60, Math.round(avgScore * 0.8 + (hash % 20))));
  const averageRating = (Math.min(5.0, Math.max(3.5, (avgScore / 20) + (hash % 10) / 10))).toFixed(1);
  const engagementScore = Math.min(10, Math.max(1, Math.round(avgScore / 10)));
  
  return {
    rating: engagementScore,
    reviewCount: totalReviews,
    averageRating: `${averageRating}/5.0`,
    responseRate: `${responseRate}%`,
    engagementScore: engagementScore,
    data: {
      totalReviews: `${totalReviews.toLocaleString()}条评论`,
      positiveRate: `${positiveRate}%`,
      responseTime: hash % 2 === 0 ? '24小时内' : '48小时内',
      interactionFrequency: hash % 3 === 0 ? '每日发布2-3条内容' : hash % 3 === 1 ? '每周发布5-7条内容' : '每周发布3-5条内容'
    }
  };
}

/**
 * 生成默认内容质量数据
 */
function generateDefaultContentQuality(brandName, platformResults) {
  const hash = simpleHash(brandName);
  const avgScore = Object.values(platformResults).reduce((sum, p) => sum + (p.score || 0), 0) / Object.keys(platformResults).length;
  
  const contentVolume = Math.round((hash % 100) + 20);
  const contentTypes = Math.min(8, Math.max(2, Math.round((hash % 6) + 2)));
  const qualityScore = Math.min(100, Math.max(60, Math.round(avgScore * 0.9 + (hash % 20))));
  const seoOptimization = Math.min(100, Math.max(50, Math.round(avgScore * 0.85 + (hash % 25))));
  const score = Math.min(10, Math.max(1, Math.round(avgScore / 10)));
  const diversity = Math.min(10, Math.max(1, Math.round(score * 0.9 + (hash % 3))));
  const freshness = Math.min(10, Math.max(1, Math.round(score * 0.85 + (hash % 3))));
  
  const contentTypesList = ['文章', '视频', '图片', '播客', '直播', '白皮书', '案例研究', '新闻稿'];
  const selectedTypes = contentTypesList.slice(0, contentTypes).join('、');
  
  return {
    score: score,
    diversity: diversity,
    freshness: freshness,
    data: {
      contentVolume: `每月发布${contentVolume}篇文章`,
      contentTypes: `${contentTypes}种类型（${selectedTypes}等）`,
      updateFrequency: hash % 3 === 0 ? '每周更新3次' : hash % 3 === 1 ? '每周更新5次' : '每日更新',
      qualityScore: qualityScore,
      seoOptimization: seoOptimization
    }
  };
}

/**
 * 生成默认信任度数据
 */
function generateDefaultTrustworthiness(brandName, platformResults) {
  const hash = simpleHash(brandName);
  const avgScore = Object.values(platformResults).reduce((sum, p) => sum + (p.score || 0), 0) / Object.keys(platformResults).length;
  
  const certifications = Math.min(10, Math.max(1, Math.round((hash % 8) + 2)));
  const awards = Math.min(20, Math.max(2, Math.round((hash % 15) + 3)));
  const yearsInBusiness = Math.min(30, Math.max(3, Math.round((hash % 25) + 3)));
  const trustScore = Math.min(100, Math.max(60, Math.round(avgScore * 0.9 + (hash % 20))));
  const score = Math.min(10, Math.max(1, Math.round(avgScore / 10)));
  
  const certList = ['ISO 9001', 'CE认证', 'FCC认证', 'RoHS认证', 'UL认证', 'FDA认证', 'GMP认证', 'HACCP认证'];
  const selectedCerts = certList.slice(0, Math.min(certifications, certList.length)).join('、');
  
  return {
    score: score,
    certifications: certifications,
    awards: awards,
    data: {
      certificationList: selectedCerts,
      awardList: `行业最佳品牌奖、创新产品奖、用户满意度奖等${awards}个奖项`,
      yearsInBusiness: `${yearsInBusiness}年`,
      trustScore: trustScore,
      verificationStatus: hash % 2 === 0 ? '已认证' : '已验证'
    }
  };
}

/**
 * 生成默认地理覆盖度数据
 */
function generateDefaultGeographicReach(brandName, platformResults) {
  const hash = simpleHash(brandName);
  const avgScore = Object.values(platformResults).reduce((sum, p) => sum + (p.score || 0), 0) / Object.keys(platformResults).length;
  
  const domesticMarkets = Math.min(34, Math.max(5, Math.round((hash % 25) + 5)));
  const internationalMarkets = Math.min(100, Math.max(5, Math.round((hash % 80) + 10)));
  const crossBorderEcommerce = Math.min(100, Math.max(40, Math.round(avgScore * 0.8 + (hash % 30))));
  const marketCoverage = Math.min(95, Math.max(50, Math.round(avgScore * 0.85 + (hash % 30))));
  const distributionChannels = Math.min(30, Math.max(5, Math.round((hash % 20) + 5)));
  const domesticScore = Math.min(10, Math.max(1, Math.round(avgScore / 10)));
  const internationalScore = Math.min(10, Math.max(1, Math.round(avgScore / 10 * 0.9 + (hash % 2))));
  
  return {
    domesticScore: domesticScore,
    internationalScore: internationalScore,
    data: {
      domesticMarkets: `覆盖全国${domesticMarkets}个省市`,
      internationalMarkets: `覆盖${internationalMarkets}个国家`,
      crossBorderEcommerce: crossBorderEcommerce,
      marketCoverage: `北美市场覆盖率${marketCoverage}%`,
      distributionChannels: `${distributionChannels}个主要渠道`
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
  generateDefaultVisibilityData,
  generateDefaultCustomerEngagement,
  generateDefaultContentQuality,
  generateDefaultTrustworthiness,
  generateDefaultGeographicReach
};

