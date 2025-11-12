/**
 * 示例数据 - 使用用户提供的Renogy数据
 */
const RENOGY_SAMPLE_DATA = {
  brandInfo: {
    name: "Renogy",
    industry: "太阳能产品",
    popularity: 7,
    description: "专注于离网和移动电源系统的太阳能充电解决方案提供商，总部位于美国加州，主要产品包括太阳能电池板、控制器、储能电池及配件。"
  },
  visibility: {
    onlinePresence: 8,
    mediaCoverage: 7,
    searchVolume: 7,
    socialMedia: 6,
    data: {
      monthlySearchVolume: "14,800次/月",
      seoScore: 85,
      websiteTraffic: "470,000-830,000次/月",
      socialMediaFollowers: "93,400人",
      aiMentions: "约 15,000+ 次",
      aiCitations: "高频",
      knowledgeGraphCoverage: "高",
      realTimeRetrieval: "支持",
      multilingualSupport: "5种语言（英语、中文、西班牙语、法语、德语）",
      aiAccuracy: "85%",
      indexedPlatforms: "5/5"
    }
  },
  aiPlatforms: {
    chatgpt: {
      likelyIndexed: true,
      confidence: 85,
      reason: "Renogy 拥有多语言官网（US、UK）、活跃电商渠道（Amazon、eBay）与大量测评内容；其品牌名独特，模型训练数据中可见度高。"
    },
    claude: {
      likelyIndexed: true,
      confidence: 80,
      reason: "Claude 依赖公共网页与新闻语料，Renogy 在能源与消费电子类网站中频繁出现。"
    },
    gemini: {
      likelyIndexed: true,
      confidence: 90,
      reason: "Google 系列模型直接爬取自家索引，Renogy 在 Google 搜索中有稳定首页排名。"
    },
    perplexity: {
      likelyIndexed: true,
      confidence: 85,
      reason: "Perplexity 使用实时网络检索，Renogy 的官网和主要电商店铺均可直接访问和引用。"
    },
    copilot: {
      likelyIndexed: true,
      confidence: 75,
      reason: "Bing 索引收录充分，Renogy 在微软生态中有产品结果和知识卡展示，因此 Copilot 能识别。"
    }
  },
  competitors: [
    {
      name: "Goal Zero",
      industry: "太阳能产品",
      aiScore: 82,
      description: "便携式太阳能电源解决方案提供商，主要产品包括便携式太阳能电池板和电源站。",
      visibility: {
        onlinePresence: 8,
        mediaCoverage: 7,
        searchVolume: 7,
        socialMedia: 6
      }
    },
    {
      name: "Jackery",
      industry: "太阳能产品",
      aiScore: 88,
      description: "便携式电源和太阳能解决方案品牌，专注于户外和应急电源产品。",
      visibility: {
        onlinePresence: 9,
        mediaCoverage: 8,
        searchVolume: 8,
        socialMedia: 7
      }
    }
  ],
  customerEngagement: {
    rating: 8,
    reviewCount: 12500,
    averageRating: "4.5/5.0",
    responseRate: "85%",
    engagementScore: 8,
    data: {
      totalReviews: "12,500条评论",
      positiveRate: "92%",
      responseTime: "24小时内",
      interactionFrequency: "每日发布2-3条内容"
    }
  },
  contentQuality: {
    score: 8,
    diversity: 8,
    freshness: 7,
    data: {
      contentVolume: "每月发布50篇文章",
      contentTypes: "5种类型（文章、视频、图片、白皮书、案例研究等）",
      updateFrequency: "每周更新5次",
      qualityScore: 85,
      seoOptimization: 82
    }
  },
  trustworthiness: {
    score: 9,
    certifications: 5,
    awards: 12,
    data: {
      certificationList: "ISO 9001、CE认证、FCC认证、RoHS认证、UL认证",
      awardList: "行业最佳品牌奖、创新产品奖、用户满意度奖等12个奖项",
      yearsInBusiness: "15年",
      trustScore: 90,
      verificationStatus: "已认证"
    }
  },
  geographicReach: {
    domesticScore: 8,
    internationalScore: 9,
    data: {
      domesticMarkets: "覆盖全国30个省市",
      internationalMarkets: "覆盖50个国家",
      crossBorderEcommerce: 88,
      marketCoverage: "北美市场覆盖率85%",
      distributionChannels: "15个主要渠道"
    }
  }
};

/**
 * 获取示例数据
 */
function getSampleData(brandName) {
  const normalizedName = brandName.toLowerCase().trim();
  
  if (normalizedName === 'renogy') {
    return RENOGY_SAMPLE_DATA;
  }
  
  return null;
}

module.exports = {
  getSampleData,
  RENOGY_SAMPLE_DATA
};

