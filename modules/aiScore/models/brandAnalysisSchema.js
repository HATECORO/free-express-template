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
 * Generate prompt for AI, explaining data model
 * @param {string} brandName - Brand name
 * @returns {string} Formatted prompt
 */
function generatePromptForAI(brandName) {
  return `Please analyze the brand "${brandName}" in detail and return the following information in JSON format. 

CRITICAL REQUIREMENTS:
1. ONLY provide data that you can actually verify or retrieve. DO NOT make up or estimate data.
2. If you cannot find real data for a field (e.g., website URL, social media accounts, blog posts), return null or an empty array/string instead of generating fake data.
3. For blog information: 
   - You MUST actively search for blog information about this brand. Try searching for "${brandName} blog", "${brandName} news", "${brandName} articles", or check if the brand's official website has a blog section.
   - If you find ANY blog post, article, or news about the brand, provide the ACTUAL latest blog post URL, title, and date from your knowledge base or real-time search results.
   - Only set hasBlog to false if you have actively searched and confirmed there is NO blog or article content available.
   - DO NOT use placeholder URLs like "https://www.brandname.com/blog/latest". Only provide URLs you can actually verify.
   - If you find blog content, set hasBlog to true and provide the actual blogInfo with real URL, title, and date.
4. For social media accounts, only include accounts that you can actually verify exist. If you cannot find real social media accounts, return an empty array.
5. For website URL, only provide it if you can actually verify the brand's official website exists. If not, set hasWebsite to false and websiteUrl to null.
6. Be accurate and honest about what you know vs. what you don't know. It's better to return null than to provide inaccurate data.
7. IMPORTANT: Before setting hasBlog to false, make sure you have actually searched for blog content. Many brands have blogs, news sections, or publish articles - please search thoroughly.

Please provide specific data and numbers whenever possible, rather than simple "high/medium/low".

## Data Model Description

### 1. brandInfo (Brand Basic Information)
- name: Brand name (string)
- industry: Industry (string, e.g., "Solar Products", "Technology", etc.)
- popularity: Popularity score (integer, range 1-10, 10 is highest)
- description: Brief brand description (string, including main business and products)

### 2. visibility (Visibility Analysis)
- onlinePresence: Online presence score (integer, 1-10)
- mediaCoverage: Media coverage score (integer, 1-10)
- searchVolume: Search volume score (integer, 1-10)
- socialMedia: Social media activity score (integer, 1-10)
- aiCitations: AI citation score (integer, 1-10)
- mediaImpact: Media impact score (integer, 1-10)
- coverage: Coverage score (integer, 1-10)
- data: Detailed data object
  - monthlySearchVolume: Monthly search volume (string, e.g., "14,800 searches/month")
  - seoScore: SEO performance score (integer, 0-100)
  - websiteTraffic: Monthly website traffic (string, e.g., "470,000-830,000 visits")
  - socialMediaFollowers: Total social media followers (string, e.g., "93,400 followers")
  - aiMentions: AI mentions count (string, e.g., "approximately 15,000+ times")
  - aiCitations: AI citation frequency (string, e.g., "high", "medium", "low")
  - knowledgeGraphCoverage: Knowledge graph coverage (string, e.g., "high", "medium", "low")
  - realTimeRetrieval: Real-time retrieval capability (string, e.g., "supported", "partially supported", "not supported")
  - multilingualSupport: Multilingual AI support (string, e.g., "5 languages", "3 languages")
  - aiAccuracy: AI answer accuracy (string, e.g., "85%")
  - indexedPlatforms: Number of indexed platforms (string, e.g., "5/5")
  - monthlyCitations: AI citations in the past month (string, e.g., "approximately 15,000+ times")
  - websiteUrl: Official website URL (full URL, e.g., "https://www.example.com"). MUST be the actual verified website URL, or null if not found.
  - hasWebsite: Whether AI has indexed the official website (boolean: true/false). Only set to true if you can actually verify the website exists.
  - socialMediaAccounts: Social media accounts array. ONLY include accounts you can actually verify. If none found, return empty array [].
    - platform: Platform name (string, e.g., "Twitter", "Facebook", etc.)
    - url: Account link (full URL) - MUST be the actual verified account URL
    - followers: Follower count (string, e.g., "50,000 followers") - only if you can find this information
  - blogInfo: Blog information object. You MUST actively search for blog posts, articles, or news about this brand. Search for "${brandName} blog", "${brandName} news", "${brandName} articles", or check the brand's website for blog/news sections. If you find ANY blog post or article, provide the ACTUAL latest one from your knowledge base or real-time search. DO NOT use placeholder URLs. If you have searched thoroughly and found no blog content, return null.
    - url: Latest blog post link (full URL) - MUST be the actual blog post URL you found through search
    - title: Latest blog post title - MUST be the actual title from the blog post you found
    - date: Publication date (string, e.g., "2024-01-15") - MUST be the actual publication date
  - hasBlog: Whether Blog has been retrieved (boolean: true/false). Set to true ONLY if you have actually found and can verify a blog post, article, or news item about the brand. Set to false ONLY if you have actively searched and confirmed there is no blog content available. Do not default to false without searching.

### 3. customerEngagement (Customer Engagement)
- rating: User rating (integer, 1-10)
- reviewCount: Total user reviews (integer, e.g., 12500)
- averageRating: Average rating (string, e.g., "4.5/5.0")
- responseRate: Brand response rate (string, e.g., "85%")
- engagementScore: User engagement score (integer, 1-10)
- data: Detailed data object
  - totalReviews: Total review count (string, e.g., "12,500 reviews")
  - positiveRate: Positive review rate (string, e.g., "92%")
  - responseTime: Average response time (string, e.g., "within 24 hours")
  - interactionFrequency: Interaction frequency (string, e.g., "2-3 posts per day")

### 4. contentQuality (Content Quality)
- score: Content quality score (integer, 1-10)
- diversity: Content diversity score (integer, 1-10)
- freshness: Content freshness score (integer, 1-10)
- data: Detailed data object
  - contentVolume: Content publishing volume (string, e.g., "50 articles per month")
  - contentTypes: Number of content types (string, e.g., "5 types (articles, videos, images, podcasts, etc.)")
  - updateFrequency: Update frequency (string, e.g., "3 updates per week")
  - qualityScore: Content quality score (integer, 0-100)
  - seoOptimization: SEO optimization level (integer, 0-100)

### 5. trustworthiness (Trustworthiness)
- score: Trustworthiness score (integer, 1-10)
- certifications: Number of certifications (integer, e.g., 5)
- awards: Number of awards (integer, e.g., 12)
- data: Detailed data object
  - certificationList: Certification list (string, e.g., "ISO 9001, CE Certification, FCC Certification, etc.")
  - awardList: Major awards (string, e.g., "Industry Best Brand Award, Innovative Product Award, etc.")
  - yearsInBusiness: Years in business (string, e.g., "15 years")
  - trustScore: Trust score (integer, 0-100)
  - verificationStatus: Verification status (string, e.g., "certified", "verified", etc.)

### 6. geographicReach (Geographic Reach)
- domesticScore: Domestic market coverage score (integer, 1-10)
- internationalScore: International market coverage score (integer, 1-10)
- data: Detailed data object
  - domesticMarkets: Number of domestic markets (string, e.g., "covering 30 provinces/cities nationwide")
  - internationalMarkets: Number of international markets (string, e.g., "covering 50 countries")
  - crossBorderEcommerce: Cross-border e-commerce performance score (integer, 0-100)
  - marketCoverage: Market coverage (string, e.g., "85% coverage in North American market")
  - distributionChannels: Number of distribution channels (string, e.g., "15 major channels")

### 7. aiPlatforms (AI Platform Indexing Status)
Analysis of the following 5 platforms:
- chatgpt: ChatGPT platform
- claude: Claude platform
- gemini: Gemini platform
- perplexity: Perplexity platform
- copilot: Copilot platform

Each platform contains:
- likelyIndexed: Whether likely to be indexed (boolean: true/false)
- confidence: Confidence level (integer, 0-100, 100 is highest)
- reason: Detailed explanation (string, explaining why it may or may not be indexed)

### 8. competitors (Competitor Analysis)
Competitor array, must contain at least 2 competitors. Each competitor contains:
- name: Competitor name (string)
- industry: Industry (string)
- aiScore: AI indexing score (integer, 0-100)
- description: Brief competitor description (string)
- visibility: Visibility object (contains onlinePresence, mediaCoverage, searchVolume, socialMedia, aiCitations, mediaImpact, coverage, all integers 1-10)

## Important Notes
1. All score fields must be integers, without quotes
2. likelyIndexed must be boolean true or false, without quotes
3. confidence must be an integer between 0-100
4. competitors array must contain at least 2 competitors, each with name, industry, aiScore, description, and visibility
5. Please provide specific numerical values for all data fields, avoid using vague descriptions like "high/medium/low"
6. If some data is unavailable or cannot be verified, use null or empty array/string. DO NOT generate fake or estimated data.
7. Please ensure the returned format is valid JSON that can be directly parsed by JSON.parse
8. The returned JSON must strictly follow the above data structure
9. ACCURACY IS MORE IMPORTANT THAN COMPLETENESS - it's better to return null than inaccurate data

Please analyze the brand "${brandName}" according to the above data model and return the result in JSON format.`;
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

