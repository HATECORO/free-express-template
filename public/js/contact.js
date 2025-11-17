// 联系页面功能
export default class Contact {
  constructor() {
    this.init();
  }

  init() {
    const form = document.getElementById('contactForm');
    if (form) {
      form.addEventListener('submit', (e) => this.handleSubmit(e));
    }
  }

  async handleSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const submitBtn = document.getElementById('contactSubmitBtn');
    const messageDiv = document.getElementById('contactMessage');
    
    // Clear previous errors and messages
    this.clearErrors();
    this.hideMessage(messageDiv);
    
    const formData = new FormData(form);
    const data = {
      name: formData.get('name')?.trim(),
      email: formData.get('email')?.trim().toLowerCase(),
      brand: formData.get('brand')?.trim() || null,
      message: formData.get('message')?.trim()
    };

    // Validation
    if (!data.name || !data.email || !data.message) {
      this.showError('Please fill in all required fields');
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      this.showError('Please enter a valid email address', 'email');
      return;
    }

    // Show loading state
    this.setLoading(submitBtn, true);

    try {
      // Get auth token if user is logged in
      // Use 'auth_token' (with underscore) to match other modules
      const token = localStorage.getItem('auth_token') || sessionStorage.getItem('auth_token');
      
      console.log('[Contact] Token check:', {
        hasToken: !!token,
        tokenLength: token ? token.length : 0,
        fromLocalStorage: !!localStorage.getItem('auth_token'),
        fromSessionStorage: !!sessionStorage.getItem('auth_token')
      });
      
      const headers = {
        'Content-Type': 'application/json'
      };
      
      if (token) {
        // Support both x-token and Authorization Bearer (like aiScore.js)
        headers['x-token'] = token;
        headers['Authorization'] = `Bearer ${token}`;
      }
      
      const response = await fetch('/api/contact/submit', {
        method: 'POST',
        headers: headers,
        body: JSON.stringify(data)
      });
      
      const result = await response.json();
      
      if (!response.ok) {
        throw new Error(result.message || 'Failed to send message');
      }
      
      // Show success message
      this.showSuccess(messageDiv, 'Message sent successfully! We will contact you soon.');
      
      // Reset form
      form.reset();
    } catch (error) {
      console.error('Contact form error:', error);
      this.showError(error.message || 'Failed to send message. Please try again later.');
    } finally {
      this.setLoading(submitBtn, false);
    }
  }

  setLoading(button, isLoading) {
    if (!button) return;
    
    const btnText = button.querySelector('.btn-text');
    const btnLoader = button.querySelector('.btn-loader');
    
    if (isLoading) {
      button.disabled = true;
      if (btnText) btnText.style.display = 'none';
      if (btnLoader) btnLoader.style.display = 'inline-block';
    } else {
      button.disabled = false;
      if (btnText) btnText.style.display = 'inline';
      if (btnLoader) btnLoader.style.display = 'none';
    }
  }

  showSuccess(messageDiv, message) {
    if (!messageDiv) return;
    messageDiv.textContent = message;
    messageDiv.className = 'contact-message success';
    messageDiv.style.display = 'block';
    
    // Scroll to message
    messageDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    
    // Auto hide after 5 seconds
    setTimeout(() => {
      this.hideMessage(messageDiv);
    }, 5000);
  }

  showError(message, field = null) {
    const messageDiv = document.getElementById('contactMessage');
    if (messageDiv) {
      messageDiv.textContent = message;
      messageDiv.className = 'contact-message error';
      messageDiv.style.display = 'block';
      messageDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    
    if (field) {
      const errorElement = document.getElementById(`${field}Error`);
      if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('show');
      }
    }
  }

  hideMessage(messageDiv) {
    if (!messageDiv) return;
    messageDiv.style.display = 'none';
  }

  clearErrors() {
    const errorMessages = document.querySelectorAll('.error-message');
    errorMessages.forEach(msg => {
      msg.classList.remove('show');
      msg.textContent = '';
    });
  }
}

