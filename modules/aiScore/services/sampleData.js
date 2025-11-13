/**
 * Sample data - using user-provided Renogy data
 */
const RENOGY_SAMPLE_DATA = {
  brandInfo: {
    name: "Renogy",
    industry: "Solar Products",
    popularity: 7,
    description: "A solar charging solutions provider specializing in off-grid and mobile power systems, headquartered in California, USA. Main products include solar panels, controllers, energy storage batteries, and accessories."
  },
  visibility: {
    onlinePresence: 8,
    mediaCoverage: 7,
    searchVolume: 7,
    socialMedia: 6,
    // New 3 dimensions for radar chart - renogy excels in AI Citations but weaker in Media Impact
    aiCitations: 9,  // Strong in AI citations
    mediaImpact: 6,  // Weaker in media impact
    coverage: 7,     // Moderate coverage
    data: {
      monthlySearchVolume: "14,800 searches/month",
      seoScore: 85,
      websiteTraffic: "470,000-830,000 visits/month",
      socialMediaFollowers: "93,400 followers",
      aiMentions: "Approximately 15,000+ mentions",
      aiCitations: "High frequency",
      knowledgeGraphCoverage: "High",
      realTimeRetrieval: "Supported",
      multilingualSupport: "5 languages",
      aiAccuracy: "85%",
      indexedPlatforms: "5/5",
      dailyCitations: "Approximately 500+ citations/day",
      exposure: "High frequency",
      monthlyCitations: "Approximately 15,000+ citations",
      websiteUrl: "https://www.renogy.com",
      hasWebsite: true,
      socialMediaAccounts: [
        {
          platform: "Twitter",
          url: "https://twitter.com/renogy",
          followers: "12,500 followers"
        },
        {
          platform: "Facebook",
          url: "https://www.facebook.com/renogy",
          followers: "64,000 followers"
        },
        {
          platform: "LinkedIn",
          url: "https://www.linkedin.com/company/renogy",
          followers: "8,200 followers"
        },
        {
          platform: "Instagram",
          url: "https://www.instagram.com/renogy",
          followers: "29,400 followers"
        }
      ],
      blogInfo: {
        url: "https://www.renogy.com/blog/solar-power-solutions-2024",
        title: "2024 Off-Grid Solar Solutions Trends and Innovations",
        date: "2024-01-15"
      },
      hasBlog: true
    }
  },
  aiPlatforms: {
    chatgpt: {
      likelyIndexed: true,
      confidence: 85,
      reason: "Renogy has multilingual official websites (US, UK), active e-commerce channels (Amazon, eBay), and extensive review content. The brand name is distinctive with high visibility in model training data."
    },
    claude: {
      likelyIndexed: true,
      confidence: 80,
      reason: "Claude relies on public web pages and news corpora. Renogy frequently appears on energy and consumer electronics websites."
    },
    gemini: {
      likelyIndexed: true,
      confidence: 90,
      reason: "Google's models directly crawl their own index. Renogy has stable first-page rankings in Google search results."
    },
    perplexity: {
      likelyIndexed: true,
      confidence: 85,
      reason: "Perplexity uses real-time web retrieval. Renogy's official website and major e-commerce stores can be directly accessed and referenced."
    },
    copilot: {
      likelyIndexed: true,
      confidence: 75,
      reason: "Bing indexing is comprehensive. Renogy has product results and knowledge card displays in Microsoft's ecosystem, enabling Copilot recognition."
    }
  },
  competitors: [
    {
      name: "Goal Zero",
      industry: "Solar Products",
      aiScore: 82,
      description: "A portable solar power solutions provider, main products include portable solar panels and power stations.",
      visibility: {
        onlinePresence: 8,
        mediaCoverage: 7,
        searchVolume: 7,
        socialMedia: 6,
        // New 3 dimensions for radar chart - Goal Zero strong in Media Impact but weaker in AI Citations
        aiCitations: 6,  // Weaker in AI citations
        mediaImpact: 8,  // Strong in media impact
        coverage: 7      // Moderate coverage
      }
    },
    {
      name: "Jackery",
      industry: "Solar Products",
      aiScore: 88,
      description: "A portable power and solar solutions brand, focusing on outdoor and emergency power products.",
      visibility: {
        onlinePresence: 9,
        mediaCoverage: 8,
        searchVolume: 8,
        socialMedia: 7,
        // New 3 dimensions for radar chart - Jackery strong in Coverage but moderate in others
        aiCitations: 7,  // Moderate AI citations
        mediaImpact: 7,  // Moderate media impact
        coverage: 9      // Strong coverage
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
      totalReviews: "12,500 reviews",
      positiveRate: "92%",
      responseTime: "Within 24 hours",
      interactionFrequency: "2-3 posts daily"
    }
  },
  contentQuality: {
    score: 8,
    diversity: 8,
    freshness: 7,
    data: {
      contentVolume: "50 articles published monthly",
      contentTypes: "5 types (articles, videos, images, white papers, case studies, etc.)",
      updateFrequency: "5 updates per week",
      qualityScore: 85,
      seoOptimization: 82
    }
  },
  trustworthiness: {
    score: 9,
    certifications: 5,
    awards: 12,
    data: {
      certificationList: "ISO 9001, CE Certification, FCC Certification, RoHS Certification, UL Certification",
      awardList: "Industry Best Brand Award, Innovative Product Award, Customer Satisfaction Award, and 12 other awards",
      yearsInBusiness: "15 years",
      trustScore: 90,
      verificationStatus: "Verified"
    }
  },
  geographicReach: {
    domesticScore: 8,
    internationalScore: 9,
    data: {
      domesticMarkets: "Covering 30 provinces and cities nationwide",
      internationalMarkets: "Covering 50 countries",
      crossBorderEcommerce: 88,
      marketCoverage: "85% market coverage in North America",
      distributionChannels: "15 major channels"
    }
  }
};

/**
 * Get sample data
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

