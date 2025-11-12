// AI评分模块
export default class AIScore {
  constructor() {
    // 从DOM获取语言配置
    this.isEnglish = document.documentElement.lang === 'en' || 
                     document.body.getAttribute('data-lang') === 'en';
    
    // 翻译文本
    this.i18n = {
      en: {
        analyze: 'Analyze',
        analyzing: 'Analyzing...',
        enterBrand: 'Please enter a brand name or keyword',
        analysisFailed: 'Analysis failed. Please try again later.',
        checkNetwork: 'Please check network connection and try again',
        excellent: 'Excellent visibility across all AI platforms',
        good: 'Good visibility with room for improvement',
        moderate: 'Moderate visibility, needs optimization',
        low: 'Low visibility, urgent action needed',
        brandInfo: 'Brand Information',
        brandOverview: 'Brand Overview',
        industry: 'Industry',
        popularity: 'Popularity',
        description: 'Description',
        aiMentions: 'AI Mentions',
        aiCitations: 'AI Citation Frequency',
        knowledgeGraphCoverage: 'Knowledge Graph Coverage',
        realTimeRetrieval: 'Real-time Retrieval',
        multilingualSupport: 'Multilingual AI Support',
        aiAccuracy: 'AI Answer Accuracy',
        aiMentionsDesc: 'Estimated number of times the brand is mentioned in AI training data and knowledge bases',
        aiCitationsDesc: 'Frequency of brand references in AI-generated responses and conversations',
        knowledgeGraphDesc: 'Coverage level in AI knowledge graphs and structured data systems',
        realTimeRetrievalDesc: 'Ability of AI systems to retrieve real-time information about the brand',
        multilingualDesc: 'Number of languages in which AI models can recognize and discuss the brand',
        aiAccuracyDesc: 'Accuracy rate of AI responses when answering questions about the brand',
        noData: 'No data available',
        noVisibilityData: 'No visibility data available',
        totalMentions: 'Total Mentions',
        platformsIndexed: 'Platforms Indexed',
        averageScore: 'Average Score',
        coverageRate: 'Coverage Rate',
        visibility: 'Visibility',
        customerEngagement: 'Customer Engagement',
        contentQuality: 'Content Quality',
        trustworthiness: 'Trustworthiness',
        geographicReach: 'Geographic Reach',
        monthlySearchVolume: 'Monthly Search Volume',
        seoScore: 'SEO Score',
        websiteTraffic: 'Website Traffic',
        socialMediaFollowers: 'Social Media Followers',
        reviewCount: 'Review Count',
        averageRating: 'Average Rating',
        responseRate: 'Response Rate',
        engagementScore: 'Engagement Score',
        contentVolume: 'Content Volume',
        contentTypes: 'Content Types',
        updateFrequency: 'Update Frequency',
        qualityScore: 'Quality Score',
        seoOptimization: 'SEO Optimization',
        certifications: 'Certifications',
        awards: 'Awards',
        yearsInBusiness: 'Years in Business',
        trustScore: 'Trust Score',
        verificationStatus: 'Verification Status',
        domesticMarkets: 'Domestic Markets',
        internationalMarkets: 'International Markets',
        crossBorderEcommerce: 'Cross-border E-commerce',
        marketCoverage: 'Market Coverage',
        distributionChannels: 'Distribution Channels'
      },
      zh: {
        analyze: '分析',
        analyzing: '分析中...',
        enterBrand: '请输入品牌名称或关键字',
        analysisFailed: '分析失败，请稍后重试。',
        checkNetwork: '请检查网络连接后重试',
        excellent: '在所有AI平台中表现优秀',
        good: '表现良好，仍有提升空间',
        moderate: '表现一般，需要优化',
        low: '收录情况较差，需要立即采取行动',
        brandInfo: '品牌信息',
        brandOverview: '品牌概览',
        industry: '行业',
        popularity: '知名度',
        description: '描述',
        aiMentions: 'AI提及次数',
        aiCitations: 'AI引用频率',
        knowledgeGraphCoverage: '知识图谱覆盖度',
        realTimeRetrieval: '实时检索能力',
        multilingualSupport: '多语言AI支持',
        aiAccuracy: 'AI回答准确性',
        aiMentionsDesc: '品牌在AI训练数据和知识库中被提及的估计次数',
        aiCitationsDesc: '品牌在AI生成回答和对话中被引用的频率',
        knowledgeGraphDesc: '品牌在AI知识图谱和结构化数据系统中的覆盖程度',
        realTimeRetrievalDesc: 'AI系统检索品牌实时信息的能力',
        multilingualDesc: 'AI模型能够识别和讨论该品牌的语言数量',
        aiAccuracyDesc: 'AI回答关于该品牌问题时的准确率',
        noData: '暂无数据',
        noVisibilityData: '暂无可见度数据',
        totalMentions: '总提及次数',
        platformsIndexed: '已收录平台',
        averageScore: '平均分数',
        coverageRate: '覆盖率',
        visibility: '在线可见度',
        customerEngagement: '用户参与度',
        contentQuality: '内容质量',
        trustworthiness: '信任度',
        geographicReach: '地理覆盖度',
        monthlySearchVolume: '月搜索量',
        seoScore: 'SEO评分',
        websiteTraffic: '网站访问量',
        socialMediaFollowers: '社交媒体粉丝数',
        reviewCount: '评论总数',
        averageRating: '平均评分',
        responseRate: '回复率',
        engagementScore: '参与度评分',
        contentVolume: '内容发布量',
        contentTypes: '内容类型',
        updateFrequency: '更新频率',
        qualityScore: '质量评分',
        seoOptimization: 'SEO优化度',
        certifications: '认证数量',
        awards: '获奖数量',
        yearsInBusiness: '成立年限',
        trustScore: '信任度评分',
        verificationStatus: '验证状态',
        domesticMarkets: '国内市场',
        internationalMarkets: '国际市场',
        crossBorderEcommerce: '跨境电商',
        marketCoverage: '市场覆盖率',
        distributionChannels: '分销渠道'
      }
    };
    
    this.t = this.isEnglish ? this.i18n.en : this.i18n.zh;
    
    // AI平台配置
    this.AI_PLATFORMS = {
      chatgpt: { name: 'ChatGPT', icon: '🤖', color: '#10a37f' },
      claude: { name: 'Claude', icon: '🧠', color: '#d97757' },
      gemini: { name: 'Gemini', icon: '💎', color: '#4285f4' },
      perplexity: { name: 'Perplexity', icon: '🔍', color: '#6366f1' },
      copilot: { name: 'Copilot', icon: '⚡', color: '#0078d4' }
    };
    
    this.init();
  }
  
  init() {
    this.initSearchForm();
  }
  
  // 初始化搜索表单
  initSearchForm() {
    const form = document.getElementById('searchForm');
    if (!form) return;
    
    const searchBtn = form.querySelector('.search-btn');
    const originalBtnText = searchBtn ? searchBtn.innerHTML : '';
    
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const brandName = document.getElementById('brandInput').value.trim();
      if (!brandName) {
        alert(this.t.enterBrand);
        return;
      }
      
      // 显示加载状态
      this.showLoading();
      if (searchBtn) {
        searchBtn.disabled = true;
        searchBtn.innerHTML = `<span class="search-icon">⏳</span> ${this.t.analyzing}`;
      }
      
      try {
        // 调用真实API
        const data = await this.analyzeBrand(brandName);
        
        // 调试：打印返回的数据结构
        console.log('API返回的数据:', data);
        console.log('customerEngagement:', data.customerEngagement);
        console.log('contentQuality:', data.contentQuality);
        console.log('trustworthiness:', data.trustworthiness);
        console.log('geographicReach:', data.geographicReach);
        
        // 渲染结果
        this.renderOverallScore(data);
        this.renderBrandInfo(data);
        this.renderCharts(data);
        this.renderDimensionCharts(data);
        this.renderMetrics(data);
        this.hideLoading();
      } catch (error) {
        console.error('分析错误:', error);
        this.showError(error.message || this.t.analysisFailed);
      } finally {
        if (searchBtn) {
          searchBtn.disabled = false;
          searchBtn.innerHTML = originalBtnText;
        }
      }
    });
  }
  
  // 简单哈希函数（用于生成一致的数据）
  simpleHash(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash;
    }
    return Math.abs(hash);
  }
  
  // 调用真实API分析品牌
  async analyzeBrand(brandName) {
    try {
      const response = await fetch('/api/ai-score/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ brandName: brandName })
      });

      const result = await response.json();
      
      if (!response.ok || result.code !== 200) {
        throw new Error(result.msg || this.t.analysisFailed);
      }

      // 转换API响应格式为前端需要的格式
      const data = result.data;
      
      // 格式化日期
      Object.keys(data.platforms).forEach(key => {
        if (data.platforms[key].lastUpdated) {
          const date = new Date(data.platforms[key].lastUpdated);
          data.platforms[key].lastUpdated = date.toLocaleDateString(this.isEnglish ? 'en-US' : 'zh-CN', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit'
          });
        }
      });
      
      return data;
    } catch (error) {
      console.error('API调用错误:', error);
      throw error;
    }
  }
  
  // 渲染总体评分
  renderOverallScore(data) {
    const score = data.overallScore;
    const circumference = 2 * Math.PI * 45;
    const offset = circumference - (score / 100) * circumference;
    
    const scoreEl = document.getElementById('overallScore');
    const brandNameEl = document.getElementById('brandName');
    const scoreCircleEl = document.getElementById('scoreCircle');
    const scoreDescEl = document.getElementById('scoreDescription');
    
    if (scoreEl) scoreEl.textContent = score;
    if (brandNameEl) brandNameEl.textContent = data.brandName;
    if (scoreCircleEl) scoreCircleEl.style.strokeDashoffset = offset;
    
    let description = '';
    if (score >= 90) {
      description = this.t.excellent;
    } else if (score >= 75) {
      description = this.t.good;
    } else if (score >= 60) {
      description = this.t.moderate;
    } else {
      description = this.t.low;
    }
    if (scoreDescEl) scoreDescEl.textContent = description;
  }
  
  // 渲染详细指标
  renderMetrics(data) {
    const grid = document.getElementById('metricsGrid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    // 使用API返回的metrics数据，如果没有则计算
    const metrics = data.metrics ? [
      { label: this.t.totalMentions, value: data.metrics.totalMentions.toLocaleString() },
      { label: this.t.platformsIndexed, value: data.metrics.indexedPlatforms },
      { label: this.t.averageScore, value: data.metrics.averageScore },
      { label: this.t.coverageRate, value: data.metrics.coverageRate }
    ] : [
      { label: this.t.totalMentions, value: Object.values(data.platforms).reduce((sum, p) => sum + p.mentions, 0).toLocaleString() },
      { label: this.t.platformsIndexed, value: Object.values(data.platforms).filter(p => p.status === 'indexed').length + '/5' },
      { label: this.t.averageScore, value: data.overallScore },
      { label: this.t.coverageRate, value: ((Object.values(data.platforms).filter(p => p.status === 'indexed').length / 5) * 100).toFixed(0) + '%' }
    ];
    
    metrics.forEach(metric => {
      const card = document.createElement('div');
      card.className = 'metric-card';
      card.innerHTML = `
        <div class="metric-label">${metric.label}</div>
        <div class="metric-value">${metric.value}</div>
      `;
      grid.appendChild(card);
    });
  }
  
  // 显示加载状态
  showLoading() {
    const resultsSection = document.getElementById('resultsSection');
    if (resultsSection) {
      resultsSection.style.display = 'block';
      resultsSection.scrollIntoView({ behavior: 'smooth' });
    }
    
    const scoreCard = document.querySelector('.overall-score-card');
    if (scoreCard) {
      scoreCard.style.opacity = '0.5';
    }
  }
  
  // 隐藏加载状态
  hideLoading() {
    const scoreCard = document.querySelector('.overall-score-card');
    if (scoreCard) {
      scoreCard.style.opacity = '1';
    }
  }
  
  // 显示错误信息
  showError(message) {
    const resultsSection = document.getElementById('resultsSection');
    if (!resultsSection) return;
    
    const errorDiv = document.createElement('div');
    errorDiv.style.cssText = 'text-align: center; padding: 60px; background: white; border-radius: 24px; margin: 40px 0;';
    errorDiv.innerHTML = `
      <div style="color: #ef4444; font-size: 1.1rem; margin-bottom: 16px;">⚠️ ${message}</div>
      <div style="color: #6b7280; font-size: 0.875rem;">${this.t.checkNetwork}</div>
    `;
    resultsSection.appendChild(errorDiv);
    this.hideLoading();
  }
  
  // 渲染品牌信息
  renderBrandInfo(data) {
    const content = document.getElementById('brandInfoContent');
    if (!content) return;
    
    if (!data.brandInfo && !data.visibility && !data.customerEngagement && !data.contentQuality && !data.trustworthiness && !data.geographicReach) {
      content.style.display = 'none';
      return;
    }
    
    content.style.display = 'block';
    
    let html = `<h3 class="section-title">${this.t.brandInfo}</h3>`;
    
    // 品牌基本信息
    if (data.brandInfo) {
      html += `
        <div class="info-group">
          <h4 class="info-group-title">${this.t.brandOverview}</h4>
          <div class="info-item">
            <span class="info-label">${this.t.industry}:</span>
            <span class="info-value">${data.brandInfo.industry || 'N/A'}</span>
          </div>
          <div class="info-item">
            <span class="info-label">${this.t.popularity}:</span>
            <span class="info-value">${data.brandInfo.popularity || 'N/A'}/10</span>
          </div>
          <div class="info-item full-width">
            <span class="info-label">${this.t.description}:</span>
            <span class="info-value">${data.brandInfo.description || 'N/A'}</span>
          </div>
        </div>
      `;
    }
    
    // 在线可见度 (Visibility)
    if (data.visibility && data.visibility.data) {
      const v = data.visibility;
      const vData = v.data;
      html += `
        <div class="info-group">
          <h4 class="info-group-title">${this.t.visibility}</h4>
          ${vData.monthlySearchVolume ? `<div class="info-item"><span class="info-label">${this.t.monthlySearchVolume}:</span><span class="info-value">${vData.monthlySearchVolume}</span></div>` : ''}
          ${vData.seoScore !== undefined ? `<div class="info-item"><span class="info-label">${this.t.seoScore}:</span><span class="info-value">${vData.seoScore}/100</span></div>` : ''}
          ${vData.websiteTraffic ? `<div class="info-item"><span class="info-label">${this.t.websiteTraffic}:</span><span class="info-value">${vData.websiteTraffic}</span></div>` : ''}
          ${vData.socialMediaFollowers ? `<div class="info-item"><span class="info-label">${this.t.socialMediaFollowers}:</span><span class="info-value">${vData.socialMediaFollowers}</span></div>` : ''}
        </div>
      `;
    }
    
    // 用户参与度 (Customer Engagement)
    if (data.customerEngagement && data.customerEngagement.data) {
      const ce = data.customerEngagement;
      const ceData = ce.data;
      html += `
        <div class="info-group">
          <h4 class="info-group-title">${this.t.customerEngagement}</h4>
          ${ce.engagementScore !== undefined ? `<div class="info-item"><span class="info-label">${this.t.engagementScore}:</span><span class="info-value">${ce.engagementScore}/10</span></div>` : ''}
          ${ceData.totalReviews ? `<div class="info-item"><span class="info-label">${this.t.reviewCount}:</span><span class="info-value">${ceData.totalReviews}</span></div>` : ''}
          ${ce.averageRating ? `<div class="info-item"><span class="info-label">${this.t.averageRating}:</span><span class="info-value">${ce.averageRating}</span></div>` : ''}
          ${ce.responseRate ? `<div class="info-item"><span class="info-label">${this.t.responseRate}:</span><span class="info-value">${ce.responseRate}</span></div>` : ''}
          ${ceData.positiveRate ? `<div class="info-item"><span class="info-label">好评率:</span><span class="info-value">${ceData.positiveRate}</span></div>` : ''}
          ${ceData.responseTime ? `<div class="info-item"><span class="info-label">平均回复时间:</span><span class="info-value">${ceData.responseTime}</span></div>` : ''}
        </div>
      `;
    }
    
    // 内容质量 (Content Quality)
    if (data.contentQuality && data.contentQuality.data) {
      const cq = data.contentQuality;
      const cqData = cq.data;
      html += `
        <div class="info-group">
          <h4 class="info-group-title">${this.t.contentQuality}</h4>
          ${cq.score !== undefined ? `<div class="info-item"><span class="info-label">质量评分:</span><span class="info-value">${cq.score}/10</span></div>` : ''}
          ${cqData.contentVolume ? `<div class="info-item"><span class="info-label">${this.t.contentVolume}:</span><span class="info-value">${cqData.contentVolume}</span></div>` : ''}
          ${cqData.contentTypes ? `<div class="info-item"><span class="info-label">${this.t.contentTypes}:</span><span class="info-value">${cqData.contentTypes}</span></div>` : ''}
          ${cqData.updateFrequency ? `<div class="info-item"><span class="info-label">${this.t.updateFrequency}:</span><span class="info-value">${cqData.updateFrequency}</span></div>` : ''}
          ${cqData.qualityScore !== undefined ? `<div class="info-item"><span class="info-label">${this.t.qualityScore}:</span><span class="info-value">${cqData.qualityScore}/100</span></div>` : ''}
          ${cqData.seoOptimization !== undefined ? `<div class="info-item"><span class="info-label">${this.t.seoOptimization}:</span><span class="info-value">${cqData.seoOptimization}/100</span></div>` : ''}
        </div>
      `;
    }
    
    // 信任度 (Trustworthiness)
    if (data.trustworthiness && data.trustworthiness.data) {
      const tw = data.trustworthiness;
      const twData = tw.data;
      html += `
        <div class="info-group">
          <h4 class="info-group-title">${this.t.trustworthiness}</h4>
          ${tw.score !== undefined ? `<div class="info-item"><span class="info-label">信任度评分:</span><span class="info-value">${tw.score}/10</span></div>` : ''}
          ${tw.certifications !== undefined ? `<div class="info-item"><span class="info-label">${this.t.certifications}:</span><span class="info-value">${tw.certifications}项</span></div>` : ''}
          ${tw.awards !== undefined ? `<div class="info-item"><span class="info-label">${this.t.awards}:</span><span class="info-value">${tw.awards}个</span></div>` : ''}
          ${twData.certificationList ? `<div class="info-item full-width"><span class="info-label">认证列表:</span><span class="info-value">${twData.certificationList}</span></div>` : ''}
          ${twData.yearsInBusiness ? `<div class="info-item"><span class="info-label">${this.t.yearsInBusiness}:</span><span class="info-value">${twData.yearsInBusiness}</span></div>` : ''}
          ${twData.trustScore !== undefined ? `<div class="info-item"><span class="info-label">${this.t.trustScore}:</span><span class="info-value">${twData.trustScore}/100</span></div>` : ''}
          ${twData.verificationStatus ? `<div class="info-item"><span class="info-label">${this.t.verificationStatus}:</span><span class="info-value">${twData.verificationStatus}</span></div>` : ''}
        </div>
      `;
    }
    
    // 地理覆盖度 (Geographic Reach)
    if (data.geographicReach && data.geographicReach.data) {
      const gr = data.geographicReach;
      const grData = gr.data;
      html += `
        <div class="info-group">
          <h4 class="info-group-title">${this.t.geographicReach}</h4>
          ${gr.domesticScore !== undefined ? `<div class="info-item"><span class="info-label">国内市场评分:</span><span class="info-value">${gr.domesticScore}/10</span></div>` : ''}
          ${gr.internationalScore !== undefined ? `<div class="info-item"><span class="info-label">国际市场评分:</span><span class="info-value">${gr.internationalScore}/10</span></div>` : ''}
          ${grData.domesticMarkets ? `<div class="info-item"><span class="info-label">${this.t.domesticMarkets}:</span><span class="info-value">${grData.domesticMarkets}</span></div>` : ''}
          ${grData.internationalMarkets ? `<div class="info-item"><span class="info-label">${this.t.internationalMarkets}:</span><span class="info-value">${grData.internationalMarkets}</span></div>` : ''}
          ${grData.crossBorderEcommerce !== undefined ? `<div class="info-item"><span class="info-label">${this.t.crossBorderEcommerce}:</span><span class="info-value">${grData.crossBorderEcommerce}/100</span></div>` : ''}
          ${grData.marketCoverage ? `<div class="info-item"><span class="info-label">${this.t.marketCoverage}:</span><span class="info-value">${grData.marketCoverage}</span></div>` : ''}
          ${grData.distributionChannels ? `<div class="info-item"><span class="info-label">${this.t.distributionChannels}:</span><span class="info-value">${grData.distributionChannels}</span></div>` : ''}
        </div>
      `;
    }
    
    content.innerHTML = html;
    
    // 渲染AI可见度雷达图
    this.renderAIVisibilityRadar(data);
  }
  
  // 将文本值转换为数值（1-10的评分）
  convertAIMetricToScore(value, metricType) {
    if (!value) return 5; // 默认值
    
    switch(metricType) {
      case 'aiMentions':
        // 从文本中提取数字，如 "约 15,000+ 次" -> 转换为1-10
        const mentionsMatch = value.toString().match(/[\d,]+/);
        if (mentionsMatch) {
          const mentions = parseInt(mentionsMatch[0].replace(/,/g, ''));
          // 根据提及次数转换为1-10的评分
          if (mentions >= 10000) return 10;
          if (mentions >= 5000) return 9;
          if (mentions >= 2000) return 8;
          if (mentions >= 1000) return 7;
          if (mentions >= 500) return 6;
          if (mentions >= 200) return 5;
          if (mentions >= 100) return 4;
          if (mentions >= 50) return 3;
          if (mentions >= 20) return 2;
          return 1;
        }
        return 5;
        
      case 'aiCitations':
        // 高频/中频/低频 -> 10/6/3
        const citation = value.toString().toLowerCase();
        if (citation.includes('高频') || citation.includes('high')) return 10;
        if (citation.includes('中频') || citation.includes('medium')) return 6;
        if (citation.includes('低频') || citation.includes('low')) return 3;
        return 5;
        
      case 'knowledgeGraphCoverage':
        // 高/中/低 -> 10/6/3
        const coverage = value.toString().toLowerCase();
        if (coverage.includes('高') || coverage.includes('high')) return 10;
        if (coverage.includes('中') || coverage.includes('medium')) return 6;
        if (coverage.includes('低') || coverage.includes('low')) return 3;
        return 5;
        
      case 'realTimeRetrieval':
        // 支持/部分支持/不支持 -> 10/6/3
        const retrieval = value.toString().toLowerCase();
        if (retrieval.includes('支持') && !retrieval.includes('部分') && !retrieval.includes('不')) return 10;
        if (retrieval.includes('部分支持') || retrieval.includes('partial')) return 6;
        if (retrieval.includes('不支持') || retrieval.includes('not')) return 3;
        return 5;
        
      case 'multilingualSupport':
        // 根据语言数量转换为1-10
        const langMatch = value.toString().match(/(\d+)/);
        if (langMatch) {
          const langCount = parseInt(langMatch[1]);
          return Math.min(10, Math.max(1, langCount * 2)); // 每种语言2分，最多10分
        }
        // 如果没有数字，根据文本判断
        const lang = value.toString().toLowerCase();
        if (lang.includes('5') || lang.includes('five')) return 10;
        if (lang.includes('4') || lang.includes('four')) return 8;
        if (lang.includes('3') || lang.includes('three')) return 6;
        if (lang.includes('2') || lang.includes('two')) return 4;
        return 2;
        
      case 'aiAccuracy':
        // 百分比转换为1-10，如 "85%" -> 8.5 -> 9
        const accuracyMatch = value.toString().match(/(\d+)/);
        if (accuracyMatch) {
          const accuracy = parseInt(accuracyMatch[1]);
          return Math.round(accuracy / 10); // 85% -> 8.5 -> 9
        }
        return 5;
        
      default:
        return 5;
    }
  }
  
  // 获取指标的原始显示值和状态
  getAIMetricDisplay(value, metricType) {
    if (!value) {
      return { displayValue: 'N/A', status: 'poor', score: 0 };
    }
    
    switch(metricType) {
      case 'aiMentions':
        // 提取数字，显示原始值
        const mentionsMatch = value.toString().match(/[\d,]+/);
        if (mentionsMatch) {
          const mentions = parseInt(mentionsMatch[0].replace(/,/g, ''));
          const score = this.convertAIMetricToScore(value, metricType);
          return {
            displayValue: mentions.toLocaleString() + '+',
            status: score >= 8 ? 'good' : score >= 5 ? 'needs-improvement' : 'poor',
            score: score,
            rawValue: mentions
          };
        }
        return { displayValue: value, status: 'needs-improvement', score: 5 };
        
      case 'aiCitations':
        const citation = value.toString().toLowerCase();
        const citationScore = this.convertAIMetricToScore(value, metricType);
        return {
          displayValue: value,
          status: citationScore >= 8 ? 'good' : citationScore >= 5 ? 'needs-improvement' : 'poor',
          score: citationScore
        };
        
      case 'knowledgeGraphCoverage':
        const coverageScore = this.convertAIMetricToScore(value, metricType);
        return {
          displayValue: value,
          status: coverageScore >= 8 ? 'good' : coverageScore >= 5 ? 'needs-improvement' : 'poor',
          score: coverageScore
        };
        
      case 'realTimeRetrieval':
        const retrievalScore = this.convertAIMetricToScore(value, metricType);
        return {
          displayValue: value,
          status: retrievalScore >= 8 ? 'good' : retrievalScore >= 5 ? 'needs-improvement' : 'poor',
          score: retrievalScore
        };
        
      case 'multilingualSupport':
        const langMatch = value.toString().match(/(\d+)/);
        const langScore = this.convertAIMetricToScore(value, metricType);
        return {
          displayValue: value,
          status: langScore >= 8 ? 'good' : langScore >= 5 ? 'needs-improvement' : 'poor',
          score: langScore
        };
        
      case 'aiAccuracy':
        const accuracyMatch = value.toString().match(/(\d+)/);
        const accuracyScore = this.convertAIMetricToScore(value, metricType);
        return {
          displayValue: value,
          status: accuracyScore >= 8 ? 'good' : accuracyScore >= 5 ? 'needs-improvement' : 'poor',
          score: accuracyScore
        };
        
      default:
        return { displayValue: value, status: 'needs-improvement', score: 5 };
    }
  }
  
  // 渲染AI可见度指标（类似PageSpeed风格）
  renderAIVisibilityRadar(data) {
    const wrapper = document.getElementById('aiVisibilityRadarWrapper');
    const radarContainer = document.getElementById('aiVisibilityRadarChart');
    
    if (!wrapper || !radarContainer) return;
    
    if (!data.visibility || !data.visibility.data) {
      wrapper.style.display = 'none';
      return;
    }
    
    wrapper.style.display = 'block';
    
    const vData = data.visibility.data;
    
    const metrics = [
      {
        key: 'aiMentions',
        label: this.t.aiMentions,
        value: vData.aiMentions,
        description: this.t.aiMentionsDesc,
        icon: 'M'
      },
      {
        key: 'aiCitations',
        label: this.t.aiCitations,
        value: vData.aiCitations,
        description: this.t.aiCitationsDesc,
        icon: 'C'
      },
      {
        key: 'knowledgeGraphCoverage',
        label: this.t.knowledgeGraphCoverage,
        value: vData.knowledgeGraphCoverage,
        description: this.t.knowledgeGraphDesc,
        icon: 'K'
      },
      {
        key: 'realTimeRetrieval',
        label: this.t.realTimeRetrieval,
        value: vData.realTimeRetrieval,
        description: this.t.realTimeRetrievalDesc,
        icon: 'R'
      },
      {
        key: 'multilingualSupport',
        label: this.t.multilingualSupport,
        value: vData.multilingualSupport,
        description: this.t.multilingualDesc,
        icon: 'L'
      },
      {
        key: 'aiAccuracy',
        label: this.t.aiAccuracy,
        value: vData.aiAccuracy,
        description: this.t.aiAccuracyDesc,
        icon: 'A'
      }
    ];
    
    let html = '';
    
    metrics.forEach(metric => {
      const metricInfo = this.getAIMetricDisplay(metric.value, metric.key);
      const score = metricInfo.score; // 1-10的评分
      
      // 计算进度条分段（基于1-10的评分，映射到0-100%）
      // 分段从左到右：0-33.3% (poor/红色), 33.3-66.6% (needs-improvement/橙色), 66.6-100% (good/绿色)
      // 评分1-10映射到0-100%：score 1 = 0%, score 10 = 100%
      // 数据越多越绿，所以高分在右边（绿色区域）
      const totalWidth = ((score - 1) / 9) * 100;
      
      let goodWidth = 0;
      let needsImprovementWidth = 0;
      let poorWidth = 0;
      
      if (totalWidth <= 33.3) {
        // 在poor区域（左边，红色）
        poorWidth = totalWidth;
        needsImprovementWidth = 0;
        goodWidth = 0;
      } else if (totalWidth <= 66.6) {
        // 在needs-improvement区域（中间，橙色）
        poorWidth = 33.3; // 红色区域占满
        needsImprovementWidth = totalWidth - 33.3; // 橙色区域到当前位置
        goodWidth = 0;
      } else {
        // 在good区域（右边，绿色）
        poorWidth = 33.3; // 红色区域占满
        needsImprovementWidth = 33.3; // 橙色区域占满
        goodWidth = totalWidth - 66.6; // 绿色区域到当前位置
      }
      
      // 标记位置（基于1-10的评分，映射到0-100%）
      const markerPosition = totalWidth;
      
      html += `
        <div class="ai-metric-card">
          <div class="ai-metric-header">
            <div class="ai-metric-title">
              <div class="ai-metric-icon ${metricInfo.status}">${metric.icon}</div>
              <span>${metric.label}</span>
            </div>
            <div class="ai-metric-value">${metricInfo.displayValue}</div>
          </div>
          <div class="ai-metric-bar-container">
            <div class="ai-metric-bar">
              <div class="ai-metric-bar-segment poor" style="width: ${poorWidth}%"></div>
              <div class="ai-metric-bar-segment needs-improvement" style="width: ${needsImprovementWidth}%"></div>
              <div class="ai-metric-bar-segment good" style="width: ${goodWidth}%"></div>
            </div>
            <div class="ai-metric-marker" style="left: ${markerPosition}%"></div>
          </div>
          <div class="ai-metric-description-text">${metric.description}</div>
        </div>
      `;
    });
    
    radarContainer.innerHTML = html;
    
    // 添加动画效果
    setTimeout(() => {
      const markers = radarContainer.querySelectorAll('.ai-metric-marker');
      const segments = radarContainer.querySelectorAll('.ai-metric-bar-segment');
      markers.forEach(marker => {
        marker.style.transition = 'left 0.5s ease';
      });
      segments.forEach(segment => {
        segment.style.transition = 'width 0.5s ease';
      });
    }, 100);
  }

  // 渲染图表（纯CSS实现，不使用ECharts）
  renderCharts(data) {
    // 竞品评分对比图（柱状图）
    const chartContainer = document.getElementById('competitorScoresChart');
    if (!chartContainer) return;
    
    // 准备数据：目标品牌 + 实际存在的竞品
    const brands = [
      { name: data.brandName, score: data.overallScore }
    ];
    
    // 只添加实际存在的竞品
    if (data.competitors && data.competitors.length > 0) {
      data.competitors.forEach(competitor => {
        if (competitor && competitor.name) {
          brands.push({
            name: competitor.name,
            score: competitor.aiScore || 0
          });
        }
      });
    }
    
    // 如果没有数据，显示提示
    if (brands.length === 0) {
      chartContainer.innerHTML = `<div style="text-align: center; padding: 60px; color: #6b7280;">${this.t.noData}</div>`;
      return;
    }
    
    let barsHtml = '';
    const maxScore = 100;
    const colors = ['#667eea', '#10a37f', '#d97757', '#f59e0b', '#ef4444']; // 支持最多5个品牌
    
    brands.forEach((brand, index) => {
      const score = brand.score;
      const percentage = (score / maxScore) * 100;
      const color = colors[index] || '#6b7280';
      
      barsHtml += `
        <div class="bar-item">
          <div class="bar-label">${brand.name}</div>
          <div class="bar-wrapper">
            <div class="bar-fill" style="width: 0%; background: ${color};" data-score="${score}" data-percentage="${percentage}">
              <span class="bar-value">${score}</span>
            </div>
          </div>
        </div>
      `;
    });
    
    chartContainer.innerHTML = `
      <div class="bar-chart">
        <div class="bar-y-axis">
          <span>100</span>
          <span>75</span>
          <span>50</span>
          <span>25</span>
          <span>0</span>
        </div>
        <div class="bar-content">
          ${barsHtml}
        </div>
      </div>
    `;
    
    // 添加动画效果：先设置宽度为0，然后动画到目标宽度
    setTimeout(() => {
      const bars = chartContainer.querySelectorAll('.bar-fill');
      bars.forEach((bar, index) => {
        const percentage = bar.getAttribute('data-percentage');
        setTimeout(() => {
          bar.style.width = percentage + '%';
        }, index * 100); // 错开动画时间，更有层次感
      });
    }, 100);
    
    // 可见度雷达图（用CSS实现，包含竞品对比）
    const radarContainer = document.getElementById('visibilityRadarChart');
    if (!radarContainer) return;
    
    // 准备品牌数据：目标品牌 + 竞品
    const brandsForRadar = [];
    
    // 添加目标品牌
    if (data.visibility) {
      brandsForRadar.push({
        name: data.brandName,
        visibility: data.visibility,
        color: '#667eea'
      });
    }
    
    // 添加竞品（最多2个）
    if (data.competitors && data.competitors.length > 0) {
      const competitorColors = ['#10a37f', '#d97757'];
      data.competitors.slice(0, 2).forEach((competitor, index) => {
        if (competitor && competitor.name) {
          // 如果竞品有visibility数据，使用它；否则基于aiScore生成模拟数据
          let competitorVisibility = competitor.visibility;
          if (!competitorVisibility && competitor.aiScore) {
            // 基于aiScore和竞品名称生成一致的可见度数据
            const baseScore = competitor.aiScore / 10; // 转换为1-10范围
            const hash1 = this.simpleHash(competitor.name + 'online');
            const hash2 = this.simpleHash(competitor.name + 'media');
            const hash3 = this.simpleHash(competitor.name + 'search');
            const hash4 = this.simpleHash(competitor.name + 'social');
            
            competitorVisibility = {
              onlinePresence: Math.max(1, Math.min(10, Math.round(baseScore + (hash1 % 3) - 1))),
              mediaCoverage: Math.max(1, Math.min(10, Math.round(baseScore * 0.9 + (hash2 % 3) - 1))),
              searchVolume: Math.max(1, Math.min(10, Math.round(baseScore * 0.95 + (hash3 % 3) - 1))),
              socialMedia: Math.max(1, Math.min(10, Math.round(baseScore * 0.85 + (hash4 % 3) - 1)))
            };
          }
          
          if (competitorVisibility) {
            brandsForRadar.push({
              name: competitor.name,
              visibility: competitorVisibility,
              color: competitorColors[index] || '#6b7280'
            });
          }
        }
      });
    }
    
    if (brandsForRadar.length === 0) {
      radarContainer.innerHTML = `<div style="text-align: center; padding: 60px; color: #6b7280;">${this.t.noVisibilityData}</div>`;
      return;
    }
    
    const labels = this.isEnglish ? [
      'Online Presence',
      'Media Coverage',
      'Search Volume',
      'Social Media'
    ] : [
      '在线存在感',
      '媒体报道',
      '搜索量',
      '社交媒体'
    ];
    
    let radarHtml = '<div class="radar-chart">';
    
    // 创建雷达图的网格
    radarHtml += '<svg class="radar-svg" viewBox="0 0 400 400">';
    
    // 绘制网格线
    for (let i = 1; i <= 5; i++) {
      const radius = (i / 5) * 150;
      radarHtml += `<circle cx="200" cy="200" r="${radius}" class="radar-grid" />`;
    }
    
    // 绘制轴线
    const axes = 4;
    for (let i = 0; i < axes; i++) {
      const angle = (i * 360 / axes - 90) * Math.PI / 180;
      const x = 200 + 150 * Math.cos(angle);
      const y = 200 + 150 * Math.sin(angle);
      radarHtml += `<line x1="200" y1="200" x2="${x}" y2="${y}" class="radar-axis" />`;
    }
    
    // 为每个品牌绘制数据区域
    brandsForRadar.forEach((brand, brandIndex) => {
      const visibilityData = brand.visibility;
      const values = [
        visibilityData.onlinePresence || 0,
        visibilityData.mediaCoverage || 0,
        visibilityData.searchVolume || 0,
        visibilityData.socialMedia || 0
      ];
      
      // 绘制数据区域
      let points = '';
      values.forEach((value, index) => {
        const angle = (index * 360 / axes - 90) * Math.PI / 180;
        const radius = (value / 10) * 150;
        const x = 200 + radius * Math.cos(angle);
        const y = 200 + radius * Math.sin(angle);
        points += `${x},${y} `;
      });
      
      const opacity = brandIndex === 0 ? 0.3 : 0.2; // 主品牌更明显
      radarHtml += `<polygon points="${points}" class="radar-area" style="fill: ${brand.color}; fill-opacity: ${opacity}; stroke: ${brand.color}; stroke-width: 2;" />`;
      
      // 绘制数据点
      values.forEach((value, index) => {
        const angle = (index * 360 / axes - 90) * Math.PI / 180;
        const radius = (value / 10) * 150;
        const x = 200 + radius * Math.cos(angle);
        const y = 200 + radius * Math.sin(angle);
        radarHtml += `<circle cx="${x}" cy="${y}" r="4" style="fill: ${brand.color}; stroke: white; stroke-width: 2;" />`;
      });
    });
    
    radarHtml += '</svg>';
    
    // 添加标签
    radarHtml += '<div class="radar-labels">';
    if (brandsForRadar.length > 0) {
      const firstBrand = brandsForRadar[0];
      const firstValues = [
        firstBrand.visibility.onlinePresence || 0,
        firstBrand.visibility.mediaCoverage || 0,
        firstBrand.visibility.searchVolume || 0,
        firstBrand.visibility.socialMedia || 0
      ];
      
      firstValues.forEach((value, index) => {
        const angle = (index * 360 / axes - 90) * Math.PI / 180;
        const radius = 180;
        const x = 200 + radius * Math.cos(angle);
        const y = 200 + radius * Math.sin(angle);
        
        // 转换为百分比定位（基于400x400的viewBox）
        const xPercent = (x / 400) * 100;
        const yPercent = (y / 400) * 100;
        
        let labelClass = 'radar-label';
        if (index === 0) labelClass += ' top';
        else if (index === 1) labelClass += ' right';
        else if (index === 2) labelClass += ' bottom';
        else if (index === 3) labelClass += ' left';
        
        radarHtml += `
          <div class="${labelClass}" style="left: ${xPercent}%; top: ${yPercent}%;">
            <div class="radar-label-text">${labels[index]}</div>
          </div>
        `;
      });
    }
    radarHtml += '</div>';
    
    // 添加图例
    radarHtml += '<div class="radar-legend">';
    brandsForRadar.forEach(brand => {
      radarHtml += `
        <div class="radar-legend-item">
          <span class="radar-legend-color" style="background: ${brand.color};"></span>
          <span class="radar-legend-text">${brand.name}</span>
        </div>
      `;
    });
    radarHtml += '</div>';
    
    radarHtml += '</div>';
    radarContainer.innerHTML = radarHtml;
  }

  // 渲染新维度图表
  renderDimensionCharts(data) {
    const container = document.getElementById('dimensionChartsContainer');
    if (!container) return;

    // 检查是否有新维度数据
    const hasData = data.customerEngagement || data.contentQuality || 
                    data.trustworthiness || data.geographicReach;
    
    if (!hasData) {
      container.style.display = 'none';
      return;
    }

    container.style.display = 'block';

    // 渲染用户参与度图表
    this.renderCustomerEngagementChart(data.customerEngagement);
    
    // 渲染内容质量图表
    this.renderContentQualityChart(data.contentQuality);
    
    // 渲染信任度图表
    this.renderTrustworthinessChart(data.trustworthiness);
    
    // 渲染地理覆盖度图表
    this.renderGeographicReachChart(data.geographicReach);
  }

  // 渲染用户参与度图表（柱状图）
  renderCustomerEngagementChart(data) {
    const container = document.getElementById('customerEngagementChart');
    if (!container || !data) {
      if (container) container.innerHTML = `<div style="text-align: center; padding: 40px; color: #6b7280;">${this.t.noData}</div>`;
      return;
    }

    // 解析平均评分（如 "4.5/5.0" -> 4.5）
    let avgRating = 0;
    if (data.averageRating) {
      const ratingMatch = data.averageRating.toString().match(/(\d+\.?\d*)/);
      if (ratingMatch) {
        avgRating = parseFloat(ratingMatch[1]);
      }
    }

    const metrics = [
      { label: this.isEnglish ? 'Engagement Score' : '参与度评分', value: data.engagementScore || data.rating || 0, max: 10, color: '#667eea' },
      { label: this.isEnglish ? 'Average Rating' : '平均评分', value: avgRating, max: 5, color: '#10a37f' },
      { label: this.isEnglish ? 'Response Rate' : '回复率', value: parseFloat(data.responseRate) || 0, max: 100, color: '#d97757' },
      { label: this.isEnglish ? 'Positive Rate' : '好评率', value: parseFloat(data.data?.positiveRate) || 0, max: 100, color: '#f59e0b' }
    ];

    let html = '<div class="dimension-bar-chart">';
    metrics.forEach(metric => {
      if (metric.value > 0) {
        const percentage = (metric.value / metric.max) * 100;
        html += `
          <div class="dimension-bar-item">
            <div class="dimension-bar-label">${metric.label}</div>
            <div class="dimension-bar-wrapper">
              <div class="dimension-bar-fill" style="width: 0%; background: ${metric.color};" data-percentage="${percentage}">
                <span class="dimension-bar-value">${metric.value}${metric.max === 100 ? '%' : metric.max === 5 ? '/5.0' : '/10'}</span>
              </div>
            </div>
          </div>
        `;
      }
    });
    html += '</div>';
    container.innerHTML = html;

    // 添加动画
    setTimeout(() => {
      const bars = container.querySelectorAll('.dimension-bar-fill');
      bars.forEach(bar => {
        const percentage = bar.getAttribute('data-percentage');
        bar.style.width = percentage + '%';
      });
    }, 100);
  }

  // 渲染内容质量图表
  renderContentQualityChart(data) {
    const container = document.getElementById('contentQualityChart');
    if (!container || !data) {
      if (container) container.innerHTML = `<div style="text-align: center; padding: 40px; color: #6b7280;">${this.t.noData}</div>`;
      return;
    }

    const metrics = [
      { label: this.isEnglish ? 'Quality Score' : '质量评分', value: data.score || 0, max: 10, color: '#667eea' },
      { label: this.isEnglish ? 'Diversity' : '多样性', value: data.diversity || 0, max: 10, color: '#10a37f' },
      { label: this.isEnglish ? 'Freshness' : '新鲜度', value: data.freshness || 0, max: 10, color: '#d97757' },
      { label: this.isEnglish ? 'SEO Optimization' : 'SEO优化度', value: data.data?.seoOptimization || 0, max: 100, color: '#f59e0b' }
    ];

    let html = '<div class="dimension-bar-chart">';
    metrics.forEach(metric => {
      if (metric.value > 0) {
        const percentage = (metric.value / metric.max) * 100;
        html += `
          <div class="dimension-bar-item">
            <div class="dimension-bar-label">${metric.label}</div>
            <div class="dimension-bar-wrapper">
              <div class="dimension-bar-fill" style="width: 0%; background: ${metric.color};" data-percentage="${percentage}">
                <span class="dimension-bar-value">${metric.value}${metric.max === 100 ? '/100' : '/10'}</span>
              </div>
            </div>
          </div>
        `;
      }
    });
    html += '</div>';
    container.innerHTML = html;

    setTimeout(() => {
      const bars = container.querySelectorAll('.dimension-bar-fill');
      bars.forEach(bar => {
        const percentage = bar.getAttribute('data-percentage');
        bar.style.width = percentage + '%';
      });
    }, 100);
  }

  // 渲染信任度图表
  renderTrustworthinessChart(data) {
    const container = document.getElementById('trustworthinessChart');
    if (!container || !data) {
      if (container) container.innerHTML = `<div style="text-align: center; padding: 40px; color: #6b7280;">${this.t.noData}</div>`;
      return;
    }

    const metrics = [
      { label: this.isEnglish ? 'Trust Score' : '信任度评分', value: data.score || 0, max: 10, color: '#667eea' },
      { label: this.isEnglish ? 'Certifications' : '认证数量', value: data.certifications || 0, max: 10, color: '#10a37f' },
      { label: this.isEnglish ? 'Awards' : '获奖数量', value: data.awards || 0, max: 20, color: '#d97757' },
      { label: this.isEnglish ? 'Trust Score (100)' : '信任度评分(100)', value: data.data?.trustScore || 0, max: 100, color: '#f59e0b' }
    ];

    let html = '<div class="dimension-bar-chart">';
    metrics.forEach(metric => {
      if (metric.value > 0) {
        const percentage = (metric.value / metric.max) * 100;
        html += `
          <div class="dimension-bar-item">
            <div class="dimension-bar-label">${metric.label}</div>
            <div class="dimension-bar-wrapper">
              <div class="dimension-bar-fill" style="width: 0%; background: ${metric.color};" data-percentage="${percentage}">
                <span class="dimension-bar-value">${metric.value}${metric.max === 100 ? '/100' : metric.max === 20 ? '个' : '/10'}</span>
              </div>
            </div>
          </div>
        `;
      }
    });
    html += '</div>';
    container.innerHTML = html;

    setTimeout(() => {
      const bars = container.querySelectorAll('.dimension-bar-fill');
      bars.forEach(bar => {
        const percentage = bar.getAttribute('data-percentage');
        bar.style.width = percentage + '%';
      });
    }, 100);
  }

  // 渲染地理覆盖度图表
  renderGeographicReachChart(data) {
    const container = document.getElementById('geographicReachChart');
    if (!container || !data) {
      if (container) container.innerHTML = `<div style="text-align: center; padding: 40px; color: #6b7280;">${this.t.noData}</div>`;
      return;
    }

    const metrics = [
      { label: this.isEnglish ? 'Domestic Score' : '国内市场评分', value: data.domesticScore || 0, max: 10, color: '#667eea' },
      { label: this.isEnglish ? 'International Score' : '国际市场评分', value: data.internationalScore || 0, max: 10, color: '#10a37f' },
      { label: this.isEnglish ? 'Cross-border E-commerce' : '跨境电商', value: data.data?.crossBorderEcommerce || 0, max: 100, color: '#d97757' }
    ];

    let html = '<div class="dimension-bar-chart">';
    metrics.forEach(metric => {
      if (metric.value > 0) {
        const percentage = (metric.value / metric.max) * 100;
        html += `
          <div class="dimension-bar-item">
            <div class="dimension-bar-label">${metric.label}</div>
            <div class="dimension-bar-wrapper">
              <div class="dimension-bar-fill" style="width: 0%; background: ${metric.color};" data-percentage="${percentage}">
                <span class="dimension-bar-value">${metric.value}${metric.max === 100 ? '/100' : '/10'}</span>
              </div>
            </div>
          </div>
        `;
      }
    });
    html += '</div>';
    container.innerHTML = html;

    setTimeout(() => {
      const bars = container.querySelectorAll('.dimension-bar-fill');
      bars.forEach(bar => {
        const percentage = bar.getAttribute('data-percentage');
        bar.style.width = percentage + '%';
      });
    }, 100);
  }
}

