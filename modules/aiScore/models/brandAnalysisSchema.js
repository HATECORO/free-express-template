/**
 * 品牌分析数据模型 Schema
 * 定义AI平台返回数据的标准格式
 */

/**
 * 品牌分析数据模型
 * 所有AI平台必须按照此模型返回数据
 */
const BrandAnalysisSchema = {
  /**
   * 品牌基本信息
   */
  brandInfo: {
    name: 'string',           // 品牌名称
    industry: 'string',       // 所属行业
    popularity: 'number',     // 知名度评分(1-10的整数)
    description: 'string'     // 品牌简要描述，包括主要业务和产品
  },

  /**
   * 可见度分析
   */
  visibility: {
    onlinePresence: 'number',      // 在线存在感评分(1-10的整数)
    mediaCoverage: 'number',       // 媒体报道评分(1-10的整数)
    searchVolume: 'number',        // 搜索量评分(1-10的整数)
    socialMedia: 'number',         // 社交媒体活跃度评分(1-10的整数)
    aiCitations: 'number',         // AI引用量评分(1-10的整数)
    mediaImpact: 'number',         // Media影响度评分(1-10的整数)
    coverage: 'number',            // 覆盖度评分(1-10的整数)
    data: {
      monthlySearchVolume: 'string',        // 月搜索量（具体数字，如：14,800次/月）
      seoScore: 'number',                   // SEO表现评分(0-100的整数)
      websiteTraffic: 'string',             // 网站月访问量（具体数字，如：470,000-830,000次）
      socialMediaFollowers: 'string',       // 社交媒体总粉丝数（具体数字，如：93,400人）
      aiMentions: 'string',                 // AI提及次数（在AI训练数据或知识库中被提及的估计次数，如：约 15,000+ 次）
      aiCitations: 'string',                // AI引用频率（在AI回答中被引用的频率，如：高频/中频/低频）
      knowledgeGraphCoverage: 'string',     // 知识图谱覆盖度（在AI知识图谱中的覆盖程度，如：高/中/低）
      realTimeRetrieval: 'string',          // 实时检索能力（AI能否实时检索到该品牌信息，如：支持/部分支持/不支持）
      multilingualSupport: 'string',        // 多语言AI支持（在不同语言的AI模型中的表现，如：5种语言/3种语言）
      aiAccuracy: 'string',                 // AI回答准确性（AI回答关于该品牌问题的准确性评分，如：85%）
      indexedPlatforms: 'string',           // 已索引平台数（在多少个AI平台中被索引，如：5/5）
      monthlyCitations: 'string',           // 近一个月AI引用次数（具体数字，如：约 15,000+ 次）
      websiteUrl: 'string',                 // 官网地址（完整URL，如：https://www.example.com）
      hasWebsite: 'boolean',                // AI是否收录官网
      socialMediaAccounts: [                // 社交媒体账号列表
        {
          platform: 'string',               // 平台名称（如：Twitter、Facebook、LinkedIn、Instagram等）
          url: 'string',                    // 账号链接（完整URL）
          followers: 'string'               // 粉丝数（具体数字，如：50,000人）
        }
      ],
      blogInfo: {
        url: 'string',                      // 最新博客文章链接（完整URL）
        title: 'string',                    // 最新博客文章标题
        date: 'string'                      // 发布日期（如：2024-01-15）
      },
      hasBlog: 'boolean'                    // Blog是否被检索到
    }
  },

  /**
   * 用户参与度
   */
  customerEngagement: {
    rating: 'number',                       // 用户评分(1-10的整数)
    reviewCount: 'number',                  // 用户评论总数（具体数字，如：12,500条评论）
    averageRating: 'string',                // 平均评分（如：4.5/5.0）
    responseRate: 'string',                 // 品牌回复率（如：85%）
    engagementScore: 'number',              // 用户参与度评分(1-10的整数)
    data: {
      totalReviews: 'string',               // 总评论数（具体数字）
      positiveRate: 'string',               // 好评率（如：92%）
      responseTime: 'string',               // 平均回复时间（如：24小时内）
      interactionFrequency: 'string'        // 互动频率（如：每日发布2-3条内容）
    }
  },

  /**
   * 内容质量
   */
  contentQuality: {
    score: 'number',                        // 内容质量评分(1-10的整数)
    diversity: 'number',                    // 内容多样性评分(1-10的整数)
    freshness: 'number',                    // 内容新鲜度评分(1-10的整数)
    data: {
      contentVolume: 'string',              // 内容发布量（如：每月发布50篇文章）
      contentTypes: 'string',               // 内容类型数量（如：文章、视频、图片、播客等5种类型）
      updateFrequency: 'string',            // 更新频率（如：每周更新3次）
      qualityScore: 'number',               // 内容质量评分(0-100的整数)
      seoOptimization: 'number'             // SEO优化程度(0-100的整数)
    }
  },

  /**
   * 信任度
   */
  trustworthiness: {
    score: 'number',                        // 信任度评分(1-10的整数)
    certifications: 'number',               // 认证数量（具体数字，如：5项认证）
    awards: 'number',                       // 获奖数量（具体数字，如：12个奖项）
    data: {
      certificationList: 'string',          // 认证列表（如：ISO 9001、CE认证、FCC认证等）
      awardList: 'string',                  // 主要奖项（如：行业最佳品牌奖、创新产品奖等）
      yearsInBusiness: 'string',            // 成立年限（如：15年）
      trustScore: 'number',                 // 信任度评分(0-100的整数)
      verificationStatus: 'string'          // 验证状态（如：已认证、已验证等）
    }
  },

  /**
   * 地理覆盖度
   */
  geographicReach: {
    domesticScore: 'number',                // 国内市场覆盖度评分(1-10的整数)
    internationalScore: 'number',           // 国际市场覆盖度评分(1-10的整数)
    data: {
      domesticMarkets: 'string',            // 国内市场数量（如：覆盖全国30个省市）
      internationalMarkets: 'string',       // 国际市场数量（如：覆盖50个国家）
      crossBorderEcommerce: 'number',       // 跨境电商表现评分(0-100的整数)
      marketCoverage: 'string',             // 市场覆盖率（如：北美市场覆盖率85%）
      distributionChannels: 'string'        // 分销渠道数量（如：15个主要渠道）
    }
  },

  /**
   * AI平台收录情况
   */
  aiPlatforms: {
    chatgpt: {
      likelyIndexed: 'boolean',             // 是否可能被收录
      confidence: 'number',                 // 置信度(0-100的整数)
      reason: 'string'                      // 详细的原因说明，包括为什么可能被收录或不被收录
    },
    claude: {
      likelyIndexed: 'boolean',
      confidence: 'number',
      reason: 'string'
    },
    gemini: {
      likelyIndexed: 'boolean',
      confidence: 'number',
      reason: 'string'
    },
    perplexity: {
      likelyIndexed: 'boolean',
      confidence: 'number',
      reason: 'string'
    },
    copilot: {
      likelyIndexed: 'boolean',
      confidence: 'number',
      reason: 'string'
    }
  },

  /**
   * 竞品分析
   */
  competitors: [
    {
      name: 'string',                       // 竞品名称
      industry: 'string',                   // 所属行业
      aiScore: 'number',                    // AI收录评分(0-100的整数)
      description: 'string',                // 竞品简要描述
      visibility: {
        onlinePresence: 'number',           // 在线存在感评分(1-10的整数)
        mediaCoverage: 'number',            // 媒体报道评分(1-10的整数)
        searchVolume: 'number',             // 搜索量评分(1-10的整数)
        socialMedia: 'number',              // 社交媒体活跃度评分(1-10的整数)
        aiCitations: 'number',              // AI引用量评分(1-10的整数)
        mediaImpact: 'number',              // Media影响度评分(1-10的整数)
        coverage: 'number'                  // 覆盖度评分(1-10的整数)
      }
    }
  ]
};

/**
 * 生成给AI的提示词，解释数据模型
 * @param {string} brandName - 品牌名称
 * @returns {string} 格式化的提示词
 */
function generatePromptForAI(brandName) {
  return `请详细分析品牌"${brandName}"的以下信息，以JSON格式返回。请尽可能提供具体的数据和数字，而不是简单的"高/中/低"。

## 数据模型说明

### 1. brandInfo (品牌基本信息)
- name: 品牌名称（字符串）
- industry: 所属行业（字符串，如："Solar Products"、"Technology"等）
- popularity: 知名度评分（整数，范围1-10，10为最高）
- description: 品牌简要描述（字符串，包括主要业务和产品）

### 2. visibility (可见度分析)
- onlinePresence: 在线存在感评分（整数，1-10）
- mediaCoverage: 媒体报道评分（整数，1-10）
- searchVolume: 搜索量评分（整数，1-10）
- socialMedia: 社交媒体活跃度评分（整数，1-10）
- aiCitations: AI引用量评分（整数，1-10）
- mediaImpact: Media影响度评分（整数，1-10）
- coverage: 覆盖度评分（整数，1-10）
- data: 详细数据对象
  - monthlySearchVolume: 月搜索量（字符串，如："14,800次/月"）
  - seoScore: SEO表现评分（整数，0-100）
  - websiteTraffic: 网站月访问量（字符串，如："470,000-830,000次"）
  - socialMediaFollowers: 社交媒体总粉丝数（字符串，如："93,400人"）
  - aiMentions: AI提及次数（字符串，如："约 15,000+ 次"）
  - aiCitations: AI引用频率（字符串，如："高频"、"中频"、"低频"）
  - knowledgeGraphCoverage: 知识图谱覆盖度（字符串，如："高"、"中"、"低"）
  - realTimeRetrieval: 实时检索能力（字符串，如："支持"、"部分支持"、"不支持"）
  - multilingualSupport: 多语言AI支持（字符串，如："5种语言"、"3种语言"）
  - aiAccuracy: AI回答准确性（字符串，如："85%"）
  - indexedPlatforms: 已索引平台数（字符串，如："5/5"）
  - monthlyCitations: 近一个月AI引用次数（字符串，如："约 15,000+ 次"）
  - websiteUrl: 官网地址（完整URL，如："https://www.example.com"）
  - hasWebsite: AI是否收录官网（布尔值：true/false）
  - socialMediaAccounts: 社交媒体账号数组
    - platform: 平台名称（字符串，如："Twitter"、"Facebook"等）
    - url: 账号链接（完整URL）
    - followers: 粉丝数（字符串，如："50,000人"）
  - blogInfo: 博客信息对象
    - url: 最新博客文章链接（完整URL）
    - title: 最新博客文章标题
    - date: 发布日期（字符串，如："2024-01-15"）
  - hasBlog: Blog是否被检索到（布尔值：true/false）

### 3. customerEngagement (用户参与度)
- rating: 用户评分（整数，1-10）
- reviewCount: 用户评论总数（整数，如：12500）
- averageRating: 平均评分（字符串，如："4.5/5.0"）
- responseRate: 品牌回复率（字符串，如："85%"）
- engagementScore: 用户参与度评分（整数，1-10）
- data: 详细数据对象
  - totalReviews: 总评论数（字符串，如："12,500条评论"）
  - positiveRate: 好评率（字符串，如："92%"）
  - responseTime: 平均回复时间（字符串，如："24小时内"）
  - interactionFrequency: 互动频率（字符串，如："每日发布2-3条内容"）

### 4. contentQuality (内容质量)
- score: 内容质量评分（整数，1-10）
- diversity: 内容多样性评分（整数，1-10）
- freshness: 内容新鲜度评分（整数，1-10）
- data: 详细数据对象
  - contentVolume: 内容发布量（字符串，如："每月发布50篇文章"）
  - contentTypes: 内容类型数量（字符串，如："5种类型（文章、视频、图片、播客等）"）
  - updateFrequency: 更新频率（字符串，如："每周更新3次"）
  - qualityScore: 内容质量评分（整数，0-100）
  - seoOptimization: SEO优化程度（整数，0-100）

### 5. trustworthiness (信任度)
- score: 信任度评分（整数，1-10）
- certifications: 认证数量（整数，如：5）
- awards: 获奖数量（整数，如：12）
- data: 详细数据对象
  - certificationList: 认证列表（字符串，如："ISO 9001、CE认证、FCC认证等"）
  - awardList: 主要奖项（字符串，如："行业最佳品牌奖、创新产品奖等"）
  - yearsInBusiness: 成立年限（字符串，如："15年"）
  - trustScore: 信任度评分（整数，0-100）
  - verificationStatus: 验证状态（字符串，如："已认证"、"已验证"等）

### 6. geographicReach (地理覆盖度)
- domesticScore: 国内市场覆盖度评分（整数，1-10）
- internationalScore: 国际市场覆盖度评分（整数，1-10）
- data: 详细数据对象
  - domesticMarkets: 国内市场数量（字符串，如："覆盖全国30个省市"）
  - internationalMarkets: 国际市场数量（字符串，如："覆盖50个国家"）
  - crossBorderEcommerce: 跨境电商表现评分（整数，0-100）
  - marketCoverage: 市场覆盖率（字符串，如："北美市场覆盖率85%"）
  - distributionChannels: 分销渠道数量（字符串，如："15个主要渠道"）

### 7. aiPlatforms (AI平台收录情况)
包含以下5个平台的分析：
- chatgpt: ChatGPT平台
- claude: Claude平台
- gemini: Gemini平台
- perplexity: Perplexity平台
- copilot: Copilot平台

每个平台包含：
- likelyIndexed: 是否可能被收录（布尔值：true/false）
- confidence: 置信度（整数，0-100，100为最高）
- reason: 详细的原因说明（字符串，解释为什么可能被收录或不被收录）

### 8. competitors (竞品分析)
竞品数组，必须包含至少2个竞品。每个竞品包含：
- name: 竞品名称（字符串）
- industry: 所属行业（字符串）
- aiScore: AI收录评分（整数，0-100）
- description: 竞品简要描述（字符串）
- visibility: 可见度对象（包含onlinePresence、mediaCoverage、searchVolume、socialMedia、aiCitations、mediaImpact、coverage，均为1-10的整数）

## 重要提示
1. 所有评分字段必须是整数，不要带引号
2. likelyIndexed必须是布尔值true或false，不要带引号
3. confidence必须是0-100之间的整数
4. competitors数组必须包含至少2个竞品，每个竞品需要提供name、industry、aiScore、description和visibility
5. 所有数据字段请提供具体数值，避免使用"高/中/低"等模糊描述
6. 如果某些数据不可用，可以使用null或空字符串，但尽量提供估算值
7. 请确保返回的是有效的JSON格式，可以直接被JSON.parse解析
8. 返回的JSON必须严格遵循上述数据结构

请按照以上数据模型分析品牌"${brandName}"，并以JSON格式返回结果。`;
}

/**
 * 验证返回的数据是否符合Schema
 * @param {Object} data - 待验证的数据
 * @returns {Object} 验证结果 { valid: boolean, errors: string[] }
 */
function validateSchema(data) {
  const errors = [];

  // 验证brandInfo
  if (!data.brandInfo) {
    errors.push('缺少brandInfo字段');
  } else {
    if (typeof data.brandInfo.name !== 'string') errors.push('brandInfo.name必须是字符串');
    if (typeof data.brandInfo.popularity !== 'number') errors.push('brandInfo.popularity必须是数字');
    if (data.brandInfo.popularity < 1 || data.brandInfo.popularity > 10) {
      errors.push('brandInfo.popularity必须在1-10之间');
    }
  }

  // 验证visibility
  if (!data.visibility) {
    errors.push('缺少visibility字段');
  } else {
    const visibilityFields = ['onlinePresence', 'mediaCoverage', 'searchVolume', 'socialMedia', 'aiCitations', 'mediaImpact', 'coverage'];
    visibilityFields.forEach(field => {
      if (typeof data.visibility[field] !== 'number') {
        errors.push(`visibility.${field}必须是数字`);
      } else if (data.visibility[field] < 1 || data.visibility[field] > 10) {
        errors.push(`visibility.${field}必须在1-10之间`);
      }
    });
  }

  // 验证aiPlatforms
  if (!data.aiPlatforms) {
    errors.push('缺少aiPlatforms字段');
  } else {
    const platforms = ['chatgpt', 'claude', 'gemini', 'perplexity', 'copilot'];
    platforms.forEach(platform => {
      if (!data.aiPlatforms[platform]) {
        errors.push(`缺少aiPlatforms.${platform}字段`);
      } else {
        if (typeof data.aiPlatforms[platform].likelyIndexed !== 'boolean') {
          errors.push(`aiPlatforms.${platform}.likelyIndexed必须是布尔值`);
        }
        if (typeof data.aiPlatforms[platform].confidence !== 'number') {
          errors.push(`aiPlatforms.${platform}.confidence必须是数字`);
        } else if (data.aiPlatforms[platform].confidence < 0 || data.aiPlatforms[platform].confidence > 100) {
          errors.push(`aiPlatforms.${platform}.confidence必须在0-100之间`);
        }
      }
    });
  }

  // 验证competitors
  if (!Array.isArray(data.competitors)) {
    errors.push('competitors必须是数组');
  } else if (data.competitors.length < 2) {
    errors.push('competitors数组必须包含至少2个竞品');
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

module.exports = {
  BrandAnalysisSchema,
  generatePromptForAI,
  validateSchema
};

