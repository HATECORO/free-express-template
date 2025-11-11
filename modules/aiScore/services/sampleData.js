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
      monthlyWebsiteVisits: "约 470,000–830,000 次（根据不同工具）",
      facebookLikes: "约 64,000 次赞",
      instagramFollowers: "约 29,400 人",
      brandedKeywordVolume_US: {
        "renogy": "约 14,800 次/月",
        "renogy solar panels": "约 4,400 次/月"
      }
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

