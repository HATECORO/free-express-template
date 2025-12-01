// AI评分模块
export default class AIScore {
  constructor() {
    // Force English only
    this.isEnglish = true;
    
    // English translations only
    this.t = {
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
      totalMentions: 'Total Mentions / M',
      platformsIndexed: 'Platforms Retrieved',
      averageScore: 'Average Score',
      coverageRate: 'Coverage Rate',
      visibility: 'Visibility',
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
    };
    
    // AI Platform Configuration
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
  
  // Initialize search form
  initSearchForm() {
    const form = document.getElementById('searchForm');
    if (!form) return;
    
    const searchBtn = form.querySelector('.search-btn');
    const originalBtnText = searchBtn ? searchBtn.innerHTML : '';
    
    // Track if user has used guest quota (for unlogged users)
    // Check both sessionStorage and localStorage for persistence
    this.guestQuotaUsed = sessionStorage.getItem('guest_quota_used') === 'true' || 
                          localStorage.getItem('guest_quota_used') === 'true';
    
    console.log('[AIScore] Initialized:', {
      guestQuotaUsed: this.guestQuotaUsed,
      sessionStorage: sessionStorage.getItem('guest_quota_used'),
      localStorage: localStorage.getItem('guest_quota_used'),
      hasToken: !!(localStorage.getItem('auth_token') || sessionStorage.getItem('auth_token'))
    });
    
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const brandName = document.getElementById('brandInput').value.trim();
      if (!brandName) {
        alert(this.t.enterBrand);
        return;
      }
      
      // Check if user is logged in
      const token = localStorage.getItem('auth_token') || sessionStorage.getItem('auth_token');
      
      console.log('[AIScore] Form submit:', {
        brandName: brandName,
        hasToken: !!token,
        guestQuotaUsed: this.guestQuotaUsed,
        sessionStorage: sessionStorage.getItem('guest_quota_used'),
        localStorage: localStorage.getItem('guest_quota_used')
      });
      
      // IMPORTANT: We let the backend decide the quota, not the frontend
      // The frontend will only check guest_quota_used AFTER receiving a 403 response from backend
      // This ensures unauthenticated users can always call the API at least once (same as logged-in users)
      // The backend will check quota based on IP+UserAgent and return 403 if exceeded
      
      // Optional: Check guest_quota_used to avoid unnecessary API calls (but this should not block the first call)
      // Only check if we're sure the quota was used (from a previous 403 response)
      if (!token) {
        const guestQuotaUsed = sessionStorage.getItem('guest_quota_used') === 'true' || 
                               localStorage.getItem('guest_quota_used') === 'true';
        
        if (guestQuotaUsed) {
          console.log('[AIScore] Guest quota was marked as used, but still calling API to let backend verify...');
          // We still call the API to let the backend verify the quota
          // The backend is the source of truth for quota checking
          // This ensures consistency even if localStorage/sessionStorage is cleared or manipulated
        }
      }
      
      console.log('[AIScore] Proceeding with API call...');
      
      // Show loading state
      this.showLoading();
      if (searchBtn) {
        searchBtn.disabled = true;
        searchBtn.innerHTML = `<span class="search-icon">⏳</span> ${this.t.analyzing}`;
      }
      
      try {
        // Call API
        const data = await this.analyzeBrand(brandName);
        
        // If request succeeded and user is not logged in, mark guest quota as used
        if (!token) {
          this.guestQuotaUsed = true;
          sessionStorage.setItem('guest_quota_used', 'true');
          localStorage.setItem('guest_quota_used', 'true'); // Also store in localStorage for persistence
        }
        
        // Render results
        this.renderOverallScore(data);
        // Render AI Visibility Metrics first, then brand info
        this.renderAIVisibilityRadar(data);
        this.renderBrandInfo(data);
        this.renderCharts(data);
        this.renderMetrics(data);
        // Render contact CTA at the end
        this.renderContactCTA();
      } catch (error) {
        console.error('Analysis error:', error);
        
        // Hide results section if it was shown
        const resultsSection = document.getElementById('resultsSection');
        if (resultsSection) {
          resultsSection.style.display = 'none';
        }
        
        // Check if it's a quota exceeded error
        const isQuotaError = error.message && (error.message.includes('quota') || error.message.includes('limit') || error.message.includes('Analysis quota exceeded') || error.message.includes('free analysis limit'));
        
        if (isQuotaError) {
          // If user is not logged in and got quota error, mark as used
          if (!token) {
            this.guestQuotaUsed = true;
            sessionStorage.setItem('guest_quota_used', 'true');
            localStorage.setItem('guest_quota_used', 'true'); // Also store in localStorage for persistence
          }
          // The showQuotaExceededModal was already called in analyzeBrand method
          // But make sure it's visible and results are hidden
          console.log('[AIScore] Quota error handled, modal should be visible');
        } else {
          // Only show generic error for non-quota errors
          this.showError(error.message || this.t.analysisFailed);
        }
      } finally {
        // Always hide loading and restore button
        this.hideLoading();
        if (searchBtn) {
          searchBtn.disabled = false;
          searchBtn.innerHTML = originalBtnText;
        }
      }
    });
    
    // Listen for logout event to reset guest quota tracking
    window.addEventListener('storage', (e) => {
      if (e.key === 'auth_token' && !e.newValue) {
        // Token was removed (logout), but we can't detect this from same tab
        // So we'll check on each form submit
      }
    });
    
    // Also listen for custom logout event
    document.addEventListener('userLoggedOut', () => {
      // When user logs out, check if they have already used guest quota
      // If they have, they should not be able to use it again
      // We keep the guestQuotaUsed flag to prevent abuse
      // The backend will also check quota based on IP+UserAgent
    });
  }
  
  // Simple hash function (for generating consistent data)
  simpleHash(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash;
    }
    return Math.abs(hash);
  }
  
  // Call API to analyze brand
  async analyzeBrand(brandName) {
    try {
      // Get token from localStorage if user is logged in
      const token = localStorage.getItem('auth_token') || sessionStorage.getItem('auth_token');
      
      console.log('[AIScore] analyzeBrand called:', {
        brandName: brandName,
        hasToken: !!token,
        tokenLength: token ? token.length : 0
      });
      
      // Prepare headers
      const headers = {
        'Content-Type': 'application/json'
      };
      
      // Add token to headers if available
      if (token) {
        headers['x-token'] = token;
        // Also support Authorization Bearer format
        headers['Authorization'] = `Bearer ${token}`;
      }
      
      console.log('[AIScore] Making API request:', {
        url: '/api/ai-score/analyze',
        method: 'POST',
        hasToken: !!token,
        headers: Object.keys(headers)
      });
      
      const response = await fetch('/api/ai-score/analyze', {
        method: 'POST',
        headers: headers,
        body: JSON.stringify({ brandName: brandName })
      });
      
      console.log('[AIScore] API response received:', {
        status: response.status,
        ok: response.ok,
        statusText: response.statusText
      });

      const result = await response.json();
      
      console.log('[AIScore] API response result:', {
        code: result.code,
        msg: result.msg,
        hasData: !!result.data,
        data: result.data
      });
      
      if (!response.ok || result.code !== 200) {
        // Check if it's a quota exceeded error
        // Check by code 403 and message containing "quota" or "limit"
        const isQuotaError = result.code === 403 && (
          (result.msg && (result.msg.toLowerCase().includes('quota') || result.msg.toLowerCase().includes('limit'))) ||
          (result.data && result.data.isLoggedIn !== undefined)
        );
        
        if (isQuotaError) {
          // Extract isLoggedIn from data or infer from token
          const isLoggedIn = result.data && result.data.isLoggedIn !== undefined 
            ? result.data.isLoggedIn 
            : !!token;
          const errorMessage = (result.data && result.data.message) || result.msg || 'Analysis quota exceeded';
          
          console.log('[AIScore] Quota exceeded error detected:', {
            isLoggedIn: isLoggedIn,
            message: errorMessage,
            resultCode: result.code,
            hasToken: !!token,
            resultData: result.data
          });
          
          // Hide results section if it was shown
          const resultsSection = document.getElementById('resultsSection');
          if (resultsSection) {
            resultsSection.style.display = 'none';
          }
          
          // If user is not logged in and got quota error, mark guest quota as used
          if (!token && !isLoggedIn) {
            this.guestQuotaUsed = true;
            sessionStorage.setItem('guest_quota_used', 'true');
            localStorage.setItem('guest_quota_used', 'true'); // Also store in localStorage for persistence
          }
          
          // Show quota exceeded modal
          this.showQuotaExceededModal(isLoggedIn, errorMessage);
          throw new Error(errorMessage);
        }
        
        // For other errors, also hide results section
        const resultsSection = document.getElementById('resultsSection');
        if (resultsSection) {
          resultsSection.style.display = 'none';
        }
        
        throw new Error(result.msg || this.t.analysisFailed);
      }
      
      // If request succeeded and user is not logged in, mark guest quota as used
      if (!token) {
        this.guestQuotaUsed = true;
        sessionStorage.setItem('guest_quota_used', 'true');
        localStorage.setItem('guest_quota_used', 'true'); // Also store in localStorage for persistence
      }

      // Transform API response format for frontend
      const data = result.data;
      
      // Format date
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
      console.error('API call error:', error);
      throw error;
    }
  }
  
  // Render overall score
  renderOverallScore(data) {
    const score = data.overallScore;
    const circumference = 2 * Math.PI * 45;
    const offset = circumference - (score / 100) * circumference;
    
    const scoreEl = document.getElementById('overallScore');
    const brandNameEl = document.getElementById('brandName');
    const scoreCircleEl = document.getElementById('scoreCircle');
    const scoreDescEl = document.getElementById('scoreDescription');
    const scoreLegendEl = document.getElementById('scoreLegend');
    
    if (scoreEl) scoreEl.textContent = score;
    if (brandNameEl) brandNameEl.textContent = data.brandName;
    if (scoreCircleEl) {
      scoreCircleEl.style.strokeDashoffset = offset;
      
      // Set color based on score
      let color = '';
      if (score < 50) {
        color = '#ef4444'; // Red
      } else if (score < 80) {
        color = '#f59e0b'; // Yellow/Orange
      } else {
        color = '#10b981'; // Green
      }
      scoreCircleEl.style.stroke = color;
    }
    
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
    
    // Add score legend
    if (scoreLegendEl) {
      scoreLegendEl.innerHTML = `
        <span class="score-legend-item">
          <span class="score-legend-color" style="background: #ef4444;"></span>
          <span class="score-legend-text">&lt;50: Poor</span>
        </span>
        <span class="score-legend-item">
          <span class="score-legend-color" style="background: #f59e0b;"></span>
          <span class="score-legend-text">50-79: Fair</span>
        </span>
        <span class="score-legend-item">
          <span class="score-legend-color" style="background: #10b981;"></span>
          <span class="score-legend-text">≥80: Good</span>
        </span>
      `;
    }
  }
  
  // Render detailed metrics
  renderMetrics(data) {
    const grid = document.getElementById('metricsGrid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    // Use API returned metrics data, or calculate if not available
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
  
  // Show loading state
  showLoading() {
    // Remove existing loading overlay if any
    const existingLoading = document.getElementById('aiScoreLoadingOverlay');
    if (existingLoading) {
      existingLoading.remove();
    }
    
    // Create loading overlay
    const loadingOverlay = document.createElement('div');
    loadingOverlay.id = 'aiScoreLoadingOverlay';
    loadingOverlay.innerHTML = `
      <div class="loading-content">
        <div class="loading-spinner">
          <div class="spinner-ring"></div>
          <div class="spinner-ring"></div>
          <div class="spinner-ring"></div>
          <div class="spinner-ring"></div>
        </div>
        <div class="loading-text">Analyzing brand with AI...</div>
        <div class="loading-subtext">This may take a few seconds</div>
      </div>
    `;
    
    // Add styles if not already added
    if (!document.getElementById('aiScoreLoadingStyles')) {
      const style = document.createElement('style');
      style.id = 'aiScoreLoadingStyles';
      style.textContent = `
        #aiScoreLoadingOverlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(8px);
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          animation: fadeIn 0.3s ease-in;
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        
        @keyframes fadeOut {
          from {
            opacity: 1;
          }
          to {
            opacity: 0;
          }
        }
        
        .loading-content {
          text-align: center;
          padding: 40px;
        }
        
        .loading-spinner {
          display: inline-block;
          position: relative;
          width: 80px;
          height: 80px;
          margin-bottom: 24px;
        }
        
        .spinner-ring {
          box-sizing: border-box;
          display: block;
          position: absolute;
          width: 64px;
          height: 64px;
          margin: 8px;
          border: 6px solid #667eea;
          border-radius: 50%;
          animation: spinner-ring 1.2s cubic-bezier(0.5, 0, 0.5, 1) infinite;
          border-color: #667eea transparent transparent transparent;
        }
        
        .spinner-ring:nth-child(1) {
          animation-delay: -0.45s;
        }
        
        .spinner-ring:nth-child(2) {
          animation-delay: -0.3s;
        }
        
        .spinner-ring:nth-child(3) {
          animation-delay: -0.15s;
        }
        
        @keyframes spinner-ring {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
        
        .loading-text {
          font-size: 1.25rem;
          font-weight: 600;
          color: #1a1a1a;
          margin-bottom: 8px;
        }
        
        .loading-subtext {
          font-size: 0.875rem;
          color: #6b7280;
        }
      `;
      document.head.appendChild(style);
    }
    
    document.body.appendChild(loadingOverlay);
    
    // Show results section
    const resultsSection = document.getElementById('resultsSection');
    if (resultsSection) {
      resultsSection.style.display = 'block';
      // Scroll to results section smoothly
      setTimeout(() => {
        resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  }
  
  // Hide loading state
  hideLoading() {
    const loadingOverlay = document.getElementById('aiScoreLoadingOverlay');
    if (loadingOverlay) {
      loadingOverlay.style.animation = 'fadeOut 0.3s ease-out';
      loadingOverlay.style.opacity = '0';
      setTimeout(() => {
        loadingOverlay.remove();
      }, 300);
    }
  }
  
  // Show error message
  showError(message) {
    const resultsSection = document.getElementById('resultsSection');
    if (!resultsSection) return;
    
    // Clear previous error messages
    const existingError = resultsSection.querySelector('.error-message');
    if (existingError) {
      existingError.remove();
    }
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.style.cssText = 'text-align: center; padding: 60px; background: white; border-radius: 24px; margin: 40px 0; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);';
    errorDiv.innerHTML = `
      <div style="color: #ef4444; font-size: 1.1rem; margin-bottom: 16px;">⚠️ ${message}</div>
      <div style="color: #6b7280; font-size: 0.875rem;">${this.t.checkNetwork || 'Please check your network connection and try again.'}</div>
    `;
    resultsSection.appendChild(errorDiv);
    
    // Ensure results section is visible
    resultsSection.style.display = 'block';
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  
  // Show quota exceeded modal
  showQuotaExceededModal(isLoggedIn, message) {
    // Remove existing modal if any
    const existingModal = document.getElementById('quotaExceededModal');
    if (existingModal) {
      existingModal.remove();
    }
    
    // Create modal HTML
    const modalHtml = `
      <div id="quotaExceededModal" class="quota-modal-overlay">
        <div class="quota-modal-content">
          <div class="quota-modal-header">
            <h2>${isLoggedIn ? 'Quota Exceeded' : 'Free Trial Limit Reached'}</h2>
            <button class="quota-modal-close" onclick="this.closest('.quota-modal-overlay').remove()">×</button>
          </div>
          <div class="quota-modal-body">
            <p>${message}</p>
            ${isLoggedIn 
              ? '<p>Please contact us to request more quota or upgrade your account.</p>'
              : ''
            }
          </div>
          <div class="quota-modal-footer">
            ${isLoggedIn
              ? '<a href="/contact" class="quota-modal-btn quota-modal-btn-primary">Contact Us</a>'
              : '<a href="/login" class="quota-modal-btn quota-modal-btn-primary">Login / Signup</a>'
            }
            <button class="quota-modal-btn quota-modal-btn-cancel" onclick="this.closest('.quota-modal-overlay').remove()">Close</button>
          </div>
        </div>
      </div>
    `;
    
    // Add modal to page
    document.body.insertAdjacentHTML('beforeend', modalHtml);
    
    // Add styles if not already added
    if (!document.getElementById('quotaModalStyles')) {
      const style = document.createElement('style');
      style.id = 'quotaModalStyles';
      style.textContent = `
        .quota-modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.6);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 10000;
          animation: fadeIn 0.2s ease;
        }
        
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        .quota-modal-content {
          background: white;
          border-radius: 12px;
          max-width: 500px;
          width: 90%;
          max-height: 90vh;
          overflow-y: auto;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          animation: slideUp 0.3s ease;
        }
        
        @keyframes slideUp {
          from {
            transform: translateY(20px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        
        .quota-modal-header {
          padding: 24px;
          border-bottom: 1px solid #e5e7eb;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        
        .quota-modal-header h2 {
          margin: 0;
          font-size: 1.5rem;
          font-weight: 600;
          color: #1f2937;
        }
        
        .quota-modal-close {
          background: none;
          border: none;
          font-size: 2rem;
          color: #6b7280;
          cursor: pointer;
          padding: 0;
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 4px;
          transition: all 0.2s;
        }
        
        .quota-modal-close:hover {
          background: #f3f4f6;
          color: #1f2937;
        }
        
        .quota-modal-body {
          padding: 24px;
        }
        
        .quota-modal-body p {
          margin: 0 0 12px 0;
          color: #4b5563;
          line-height: 1.6;
        }
        
        .quota-modal-body p:last-child {
          margin-bottom: 0;
        }
        
        .quota-modal-footer {
          padding: 24px;
          border-top: 1px solid #e5e7eb;
          display: flex;
          gap: 12px;
          justify-content: flex-end;
          flex-wrap: wrap;
        }
        
        .quota-modal-btn {
          padding: 10px 20px;
          border-radius: 6px;
          font-size: 0.9375rem;
          font-weight: 500;
          cursor: pointer;
          text-decoration: none;
          display: inline-block;
          transition: all 0.2s;
          border: none;
        }
        
        .quota-modal-btn-primary {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
        }
        
        .quota-modal-btn-primary:hover {
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
        }
        
        .quota-modal-btn-secondary {
          background: #f3f4f6;
          color: #374151;
        }
        
        .quota-modal-btn-secondary:hover {
          background: #e5e7eb;
        }
        
        .quota-modal-btn-cancel {
          background: white;
          color: #6b7280;
          border: 1px solid #d1d5db;
        }
        
        .quota-modal-btn-cancel:hover {
          background: #f9fafb;
          border-color: #9ca3af;
        }
        
        @media (max-width: 640px) {
          .quota-modal-content {
            width: 95%;
            margin: 20px;
          }
          
          .quota-modal-header,
          .quota-modal-body,
          .quota-modal-footer {
            padding: 20px;
          }
          
          .quota-modal-footer {
            flex-direction: column;
          }
          
          .quota-modal-btn {
            width: 100%;
            text-align: center;
          }
        }
      `;
      document.head.appendChild(style);
    }
    
    // Close on overlay click
    const modal = document.getElementById('quotaExceededModal');
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.remove();
      }
    });
    
    // Close on Escape key
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        modal.remove();
        document.removeEventListener('keydown', handleEscape);
      }
    };
    document.addEventListener('keydown', handleEscape);
  }
  
  // Render brand information (redesigned: industry and AI tool performance)
  renderBrandInfo(data) {
    const content = document.getElementById('brandInfoContent');
    if (!content) return;
    
    content.style.display = 'block';
    
    let html = '';
    
    // AI tool performance cards - detailed version
    const vData = data.visibility?.data || {};
    const monthlyCitations = vData.monthlyCitations || vData.aiMentions || '0';
    const websiteUrl = vData.websiteUrl || '';
    const hasWebsite = vData.hasWebsite !== undefined ? vData.hasWebsite : !!websiteUrl;
    const socialMediaAccounts = vData.socialMediaAccounts || [];
    const hasMediaAccounts = socialMediaAccounts.length > 0;
    const blogInfo = vData.blogInfo || null;
    // Check both hasBlog flag and blogInfo existence
    // If hasBlog is explicitly true, use it; otherwise check if blogInfo exists with a URL
    const hasBlog = vData.hasBlog === true ? true : (blogInfo && blogInfo.url ? true : false);
    
    // Debug log to help identify issues
    if (vData.hasBlog !== undefined || blogInfo) {
      console.log('[Blog Detection]', {
        hasBlogFlag: vData.hasBlog,
        blogInfo: blogInfo,
        hasBlogResult: hasBlog
      });
    }
    
    html += `
      <div class="ai-score-section">
        <div class="section-title-wrapper">
          <h3 class="section-subtitle">AI Tool Performance</h3>
          <p class="section-subtitle-note">Data based on the past month</p>
        </div>
        
        <!-- Monthly AI Citations -->
        <div class="ai-performance-item">
          <div class="ai-performance-header">
            <div class="ai-performance-icon">📊</div>
            <div class="ai-performance-title">Monthly AI Citations</div>
          </div>
          <div class="ai-performance-value">${monthlyCitations}</div>
        </div>
        
        <!-- Official Website Indexed -->
        <div class="ai-performance-item ${hasWebsite ? 'active' : 'inactive'}">
          <div class="ai-performance-header">
            <div class="ai-performance-icon">🌐</div>
            <div class="ai-performance-title">Official Website Indexed</div>
            <div class="ai-performance-status">${hasWebsite ? 'Yes' : 'No'}</div>
          </div>
          ${hasWebsite && websiteUrl ? `
            <div class="ai-performance-detail">
              <a href="${websiteUrl}" target="_blank" rel="noopener noreferrer" class="ai-performance-link">${websiteUrl}</a>
            </div>
          ` : ''}
        </div>
        
        <!-- Social Media Accounts -->
        <div class="ai-performance-item ${hasMediaAccounts ? 'active' : 'inactive'}">
          <div class="ai-performance-header">
            <div class="ai-performance-icon">📱</div>
            <div class="ai-performance-title">Social Media Accounts Indexed</div>
            <div class="ai-performance-status">${hasMediaAccounts ? 'Yes' : 'No'}</div>
          </div>
          ${hasMediaAccounts && socialMediaAccounts.length > 0 ? `
            <div class="ai-performance-detail">
              <div class="social-media-list">
                ${socialMediaAccounts.map(account => `
                  <div class="social-media-item">
                    <span class="social-media-platform">${account.platform || ''}</span>
                    ${account.url ? `<a href="${account.url}" target="_blank" rel="noopener noreferrer" class="social-media-link">${account.url}</a>` : ''}
                    ${account.followers ? `<span class="social-media-followers">${account.followers}</span>` : ''}
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}
        </div>
        
        <!-- Blog Indexed -->
        <div class="ai-performance-item ${hasBlog ? 'active' : 'inactive'}">
          <div class="ai-performance-header">
            <div class="ai-performance-icon">📝</div>
            <div class="ai-performance-title">Blog Indexed</div>
            <div class="ai-performance-status">${hasBlog ? 'Yes' : 'No'}</div>
          </div>
          ${hasBlog && blogInfo ? `
            <div class="ai-performance-detail">
              <div class="blog-info">
                <div class="blog-title">
                  <a href="${blogInfo.url}" target="_blank" rel="noopener noreferrer" class="blog-link">${blogInfo.title || blogInfo.url}</a>
                </div>
                ${blogInfo.date ? `<div class="blog-date">Published: ${blogInfo.date}</div>` : ''}
              </div>
            </div>
          ` : ''}
        </div>
      </div>
    `;
    
    content.innerHTML = html;
  }
  
  // Render contact CTA card
  renderContactCTA() {
    const ctaSection = document.getElementById('contactCTASection');
    if (!ctaSection) return;
    
    ctaSection.style.display = 'block';
    
    ctaSection.innerHTML = `
      <div class="contact-cta-card">
        <div class="contact-cta-icon">💡</div>
        <div class="contact-cta-content">
          <h4>Want Detailed Analysis & Solutions?</h4>
          <p>Contact us for comprehensive brand analysis and AI visibility optimization strategies</p>
          <a href="/contact" class="contact-cta-btn">Contact Us</a>
        </div>
      </div>
    `;
  }
  
  // Convert text value to numeric score (1-10)
  convertAIMetricToScore(value, metricType) {
    if (!value) return 5; // Default value
    
    switch(metricType) {
      case 'aiMentions':
        // Extract number from text, e.g., "约 15,000+ 次" -> convert to 1-10
        const mentionsMatch = value.toString().match(/[\d,]+/);
        if (mentionsMatch) {
          const mentions = parseInt(mentionsMatch[0].replace(/,/g, ''));
          // Convert mentions count to 1-10 score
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
        // High/Medium/Low frequency -> 10/6/3
        const citation = value.toString().toLowerCase();
        if (citation.includes('high')) return 10;
        if (citation.includes('medium')) return 6;
        if (citation.includes('low')) return 3;
        return 5;
        
      case 'knowledgeGraphCoverage':
        // High/Medium/Low -> 10/6/3
        const coverage = value.toString().toLowerCase();
        if (coverage.includes('high')) return 10;
        if (coverage.includes('medium')) return 6;
        if (coverage.includes('low')) return 3;
        return 5;
        
      case 'realTimeRetrieval':
        // Support/Partial support/Not supported -> 10/6/3
        const retrieval = value.toString().toLowerCase();
        if (retrieval.includes('support') && !retrieval.includes('partial') && !retrieval.includes('not')) return 10;
        if (retrieval.includes('partial')) return 6;
        if (retrieval.includes('not') || retrieval.includes('unsupported')) return 3;
        return 5;
        
      case 'multilingualSupport':
        // Convert language count to 1-10
        const langMatch = value.toString().match(/(\d+)/);
        if (langMatch) {
          const langCount = parseInt(langMatch[1]);
          return Math.min(10, Math.max(1, langCount * 2)); // 2 points per language, max 10
        }
        // If no number found, judge by text
        const lang = value.toString().toLowerCase();
        if (lang.includes('5') || lang.includes('five')) return 10;
        if (lang.includes('4') || lang.includes('four')) return 8;
        if (lang.includes('3') || lang.includes('three')) return 6;
        if (lang.includes('2') || lang.includes('two')) return 4;
        return 2;
        
      case 'aiAccuracy':
        // Convert percentage to 1-10, e.g., "85%" -> 8.5 -> 9
        const accuracyMatch = value.toString().match(/(\d+)/);
        if (accuracyMatch) {
          const accuracy = parseInt(accuracyMatch[1]);
          return Math.round(accuracy / 10); // 85% -> 8.5 -> 9 (round to nearest integer)
        }
        return 5;
        
      default:
        return 5;
    }
  }
  
  // Get metric's original display value and status
  getAIMetricDisplay(value, metricType) {
    if (!value) {
      return { displayValue: 'N/A', status: 'poor', score: 0 };
    }
    
    switch(metricType) {
      case 'aiMentions':
        // Extract number, display original value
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
  
  // Render AI visibility metrics (PageSpeed-like style)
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
      const score = metricInfo.score; // 1-10 score
      
      // Calculate progress bar segments (based on 1-10 score, mapped to 0-100%)
      // Segments from left to right: 0-33.3% (poor/red), 33.3-66.6% (needs-improvement/orange), 66.6-100% (good/green)
      // Score 1-10 mapped to 0-100%: score 1 = 0%, score 10 = 100%
      // More data = greener, so high scores on the right (green area)
      const totalWidth = ((score - 1) / 9) * 100;
      
      let goodWidth = 0;
      let needsImprovementWidth = 0;
      let poorWidth = 0;
      
      if (totalWidth <= 33.3) {
        // In poor area (left, red)
        poorWidth = totalWidth;
        needsImprovementWidth = 0;
        goodWidth = 0;
      } else if (totalWidth <= 66.6) {
        // In needs-improvement area (middle, orange)
        poorWidth = 33.3; // Red area full
        needsImprovementWidth = totalWidth - 33.3; // Orange area to current position
        goodWidth = 0;
      } else {
        // In good area (right, green)
        poorWidth = 33.3; // Red area full
        needsImprovementWidth = 33.3; // Orange area full
        goodWidth = totalWidth - 66.6; // Green area to current position
      }
      
      // Marker position (based on 1-10 score, mapped to 0-100%)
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

  // Render charts (pure CSS implementation, no ECharts)
  renderCharts(data) {
    // Competitor scores comparison chart (bar chart)
    const chartContainer = document.getElementById('competitorScoresChart');
    if (!chartContainer) return;
    
    // Prepare data: target brand + existing competitors
    const brands = [
      { name: data.brandName, score: data.overallScore }
    ];
    
    // Only add existing competitors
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
    
    // If no data, show message
    if (brands.length === 0) {
      chartContainer.innerHTML = `<div style="text-align: center; padding: 60px; color: #6b7280;">${this.t.noData}</div>`;
      return;
    }
    
    let barsHtml = '';
    const maxScore = 100;
    const colors = ['#667eea', '#10a37f', '#d97757', '#f59e0b', '#ef4444']; // Support up to 5 brands
    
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
        <div class="bar-content">
          ${barsHtml}
        </div>
      </div>
    `;
    
    // Add animation: set width to 0 first, then animate to target width
    setTimeout(() => {
      const bars = chartContainer.querySelectorAll('.bar-fill');
      bars.forEach((bar, index) => {
        const percentage = bar.getAttribute('data-percentage');
        setTimeout(() => {
          bar.style.width = percentage + '%';
        }, index * 100); // Stagger animation timing for better layering
      });
    }, 100);
    
    // Visibility radar chart (CSS implementation, includes competitor comparison)
    const radarContainer = document.getElementById('visibilityRadarChart');
    if (!radarContainer) return;
    
    // Prepare brand data: target brand + competitors
    const brandsForRadar = [];
    
    console.log('=== Radar Chart Data Preparation ===');
    console.log('Target brand:', data.brandName);
    console.log('Visibility data:', data.visibility);
    console.log('Competitors:', data.competitors);
    
    // Add target brand
    if (data.visibility) {
      // Ensure target brand has the new 3 dimensions
      const targetVisibility = { ...data.visibility };
      // If new dimensions don't exist, map from old dimensions
      if (!targetVisibility.aiCitations) {
        targetVisibility.aiCitations = targetVisibility.onlinePresence || 5;
      }
      if (!targetVisibility.mediaImpact) {
        targetVisibility.mediaImpact = targetVisibility.mediaCoverage || 5;
      }
      if (!targetVisibility.coverage) {
        targetVisibility.coverage = targetVisibility.searchVolume || 5;
      }
      
      // Ensure all values are valid numbers
      targetVisibility.aiCitations = Number(targetVisibility.aiCitations) || 5;
      targetVisibility.mediaImpact = Number(targetVisibility.mediaImpact) || 5;
      targetVisibility.coverage = Number(targetVisibility.coverage) || 5;
      
      console.log('Target brand visibility data:', {
        brandName: data.brandName,
        original: data.visibility,
        mapped: targetVisibility
      });
      
      brandsForRadar.push({
        name: data.brandName,
        visibility: targetVisibility,
        color: '#667eea'
      });
      console.log('✓ Added target brand to radar:', data.brandName);
    } else {
      console.warn('✗ No visibility data for target brand:', data.brandName);
    }
    
    // Add competitors (max 2)
    if (data.competitors && data.competitors.length > 0) {
      const competitorColors = ['#10a37f', '#d97757'];
      data.competitors.slice(0, 2).forEach((competitor, index) => {
        console.log(`Processing competitor ${index}:`, competitor);
        if (competitor && competitor.name) {
          // If competitor has visibility data, use it; otherwise generate simulated data based on aiScore
          let competitorVisibility = competitor.visibility;
          if (!competitorVisibility && competitor.aiScore) {
            // Generate consistent visibility data based on aiScore and competitor name
            const baseScore = competitor.aiScore / 10; // Convert to 1-10 range
            const hash1 = this.simpleHash(competitor.name + 'ai');
            const hash2 = this.simpleHash(competitor.name + 'media');
            const hash3 = this.simpleHash(competitor.name + 'coverage');
            
            competitorVisibility = {
              aiCitations: Math.max(1, Math.min(10, Math.round(baseScore + (hash1 % 3) - 1))),
              mediaImpact: Math.max(1, Math.min(10, Math.round(baseScore * 0.9 + (hash2 % 3) - 1))),
              coverage: Math.max(1, Math.min(10, Math.round(baseScore * 0.95 + (hash3 % 3) - 1)))
            };
            console.log(`Generated visibility for ${competitor.name}:`, competitorVisibility);
          } else if (competitorVisibility) {
            // Ensure competitor has the new 3 dimensions
            if (!competitorVisibility.aiCitations) {
              competitorVisibility.aiCitations = competitorVisibility.onlinePresence || 5;
            }
            if (!competitorVisibility.mediaImpact) {
              competitorVisibility.mediaImpact = competitorVisibility.mediaCoverage || 5;
            }
            if (!competitorVisibility.coverage) {
              competitorVisibility.coverage = competitorVisibility.searchVolume || 5;
            }
            // Ensure all values are valid numbers
            competitorVisibility.aiCitations = Number(competitorVisibility.aiCitations) || 5;
            competitorVisibility.mediaImpact = Number(competitorVisibility.mediaImpact) || 5;
            competitorVisibility.coverage = Number(competitorVisibility.coverage) || 5;
            console.log(`Using existing visibility for ${competitor.name}:`, competitorVisibility);
          } else {
            // No visibility data and no aiScore, use default
            competitorVisibility = {
              aiCitations: 5,
              mediaImpact: 5,
              coverage: 5
            };
            console.log(`Using default visibility for ${competitor.name}:`, competitorVisibility);
          }
          
          brandsForRadar.push({
            name: competitor.name,
            visibility: competitorVisibility,
            color: competitorColors[index] || '#6b7280'
          });
          console.log(`✓ Added competitor ${index} to radar:`, competitor.name);
        } else {
          console.warn(`✗ Skipping invalid competitor ${index}:`, competitor);
        }
      });
    } else {
      console.warn('✗ No competitors data');
    }
    
    console.log('Total brands for radar:', brandsForRadar.length);
    console.log('Brands list:', brandsForRadar.map(b => b.name));
    
    if (brandsForRadar.length === 0) {
      radarContainer.innerHTML = `<div style="text-align: center; padding: 60px; color: #6b7280;">${this.t.noVisibilityData}</div>`;
      return;
    }
    
    // 3 dimensions: AI Citations, Media Impact, Coverage
    const labels = [
      'AI Citations',
      'Media Impact',
      'Coverage'
    ];
    
    let radarHtml = '<div class="radar-chart-wrapper">';
    radarHtml += '<div class="radar-chart">';
    
    // Create radar chart grid
    radarHtml += '<svg class="radar-svg" viewBox="0 0 400 400">';
    
    // Draw grid lines
    for (let i = 1; i <= 5; i++) {
      const radius = (i / 5) * 150;
      radarHtml += `<circle cx="200" cy="200" r="${radius}" class="radar-grid" />`;
    }
    
    // Draw axes (3 axes for 3 dimensions)
    const axes = 3;
    for (let i = 0; i < axes; i++) {
      const angle = (i * 360 / axes - 90) * Math.PI / 180;
      const x = 200 + 150 * Math.cos(angle);
      const y = 200 + 150 * Math.sin(angle);
      radarHtml += `<line x1="200" y1="200" x2="${x}" y2="${y}" class="radar-axis" />`;
    }
    
    // Draw data area for each brand
    brandsForRadar.forEach((brand, brandIndex) => {
      const visibilityData = brand.visibility;
      // Map to 3 dimensions: AI Citations, Media Impact, Coverage
      let values = [
        visibilityData.aiCitations || visibilityData.onlinePresence || 0,
        visibilityData.mediaImpact || visibilityData.mediaCoverage || 0,
        visibilityData.coverage || visibilityData.searchVolume || 0
      ];
      
      // Ensure values are valid (at least 1 if any data exists)
      const hasData = values.some(v => v > 0);
      if (!hasData) {
        console.warn(`No visibility data for brand: ${brand.name}`, visibilityData);
        // If no data, set default values to make it visible
        values = [5, 5, 5]; // Default to middle values
      }
      
      // Debug log
      console.log(`Rendering brand ${brandIndex}: ${brand.name}`, {
        color: brand.color,
        values: values,
        visibilityData: visibilityData,
        isMainBrand: brandIndex === 0
      });
      
      // Draw data area
      let points = '';
      const pointCoords = [];
      values.forEach((value, index) => {
        const angle = (index * 360 / axes - 90) * Math.PI / 180;
        const radius = (value / 10) * 150;
        const x = 200 + radius * Math.cos(angle);
        const y = 200 + radius * Math.sin(angle);
        points += `${x},${y} `;
        pointCoords.push({ x, y, value, angle: (angle * 180 / Math.PI).toFixed(1) });
      });
      
      console.log(`  Points for ${brand.name}:`, pointCoords);
      
      // Main brand (index 0) should be more visible
      const isMainBrand = brandIndex === 0;
      const fillOpacity = isMainBrand ? 0.4 : 0.3; // Increased opacity for better visibility
      const strokeWidth = isMainBrand ? 3.5 : 3; // Increased stroke width
      const pointRadius = isMainBrand ? 7 : 6; // Increased point size
      
      console.log(`  Drawing polygon for ${brand.name}:`, {
        points: points.trim(),
        fillOpacity,
        strokeWidth,
        color: brand.color
      });
      
      radarHtml += `<polygon points="${points.trim()}" class="radar-area" style="fill: ${brand.color}; fill-opacity: ${fillOpacity}; stroke: ${brand.color}; stroke-width: ${strokeWidth};" />`;
      
      // Draw data points
      values.forEach((value, index) => {
        const angle = (index * 360 / axes - 90) * Math.PI / 180;
        const radius = (value / 10) * 150;
        const x = 200 + radius * Math.cos(angle);
        const y = 200 + radius * Math.sin(angle);
        radarHtml += `<circle cx="${x}" cy="${y}" r="${pointRadius}" style="fill: ${brand.color}; stroke: white; stroke-width: ${isMainBrand ? 3 : 2.5};" />`;
      });
    });
    
    radarHtml += '</svg>';
    
    // Add labels (only dimension names, no values)
    radarHtml += '<div class="radar-labels">';
    labels.forEach((label, index) => {
      const angle = (index * 360 / axes - 90) * Math.PI / 180;
      const radius = 180;
      const x = 200 + radius * Math.cos(angle);
      const y = 200 + radius * Math.sin(angle);
      
      // Convert to percentage positioning (based on 400x400 viewBox)
      const xPercent = (x / 400) * 100;
      const yPercent = (y / 400) * 100;
      
      let labelClass = 'radar-label';
      if (index === 0) labelClass += ' top';
      else if (index === 1) labelClass += ' right';
      else if (index === 2) labelClass += ' bottom';
      
      radarHtml += `
        <div class="${labelClass}" style="left: ${xPercent}%; top: ${yPercent}%;">
          <div class="radar-label-text">${label}</div>
        </div>
      `;
    });
    radarHtml += '</div>'; // Close radar-labels
    
    radarHtml += '</div>'; // Close radar-chart
    
    // Add legend at the bottom (brand names)
    radarHtml += '<div class="radar-legend">';
    brandsForRadar.forEach(brand => {
      radarHtml += `
        <div class="radar-legend-item">
          <span class="radar-legend-color" style="background: ${brand.color};"></span>
          <span class="radar-legend-text">${brand.name}</span>
        </div>
      `;
    });
    radarHtml += '</div>'; // Close radar-legend
    
    radarHtml += '</div>'; // Close radar-chart-wrapper
    radarContainer.innerHTML = radarHtml;
  }

}

