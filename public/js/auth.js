/**
 * 认证相关功能
 * 处理登录、注册等前端逻辑
 */

class Auth {
  constructor() {
    this.init();
  }

  init() {
    // 初始化登录表单
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
      this.initLoginForm(loginForm);
    }

    // 初始化注册表单
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
      this.initRegisterForm(registerForm);
    }

  }

  /**
   * 初始化登录表单
   */
  initLoginForm(form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      await this.handleLogin(form);
    });
  }

  /**
   * 初始化注册表单
   */
  initRegisterForm(form) {
    // 实时验证密码确认
    const passwordInput = document.getElementById('registerPassword');
    const passwordConfirmInput = document.getElementById('registerPasswordConfirm');
    
    if (passwordConfirmInput) {
      passwordConfirmInput.addEventListener('input', () => {
        this.validatePasswordMatch(passwordInput, passwordConfirmInput);
      });
    }

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      await this.handleRegister(form);
    });
  }


  /**
   * 处理登录
   */
  async handleLogin(form) {
    const submitBtn = document.getElementById('loginSubmitBtn');
    const messageDiv = document.getElementById('loginMessage');
    
    // 清除之前的错误信息
    this.clearErrors('loginForm');
    this.hideMessage(messageDiv);

    // 获取表单数据
    const formData = new FormData(form);
    const data = {
      username: formData.get('username').trim(),
      password: formData.get('password')
    };

    // 基本验证
    if (!data.username || !data.password) {
      this.showError('loginForm', 'username', 'Please enter username and password');
      return;
    }

    // 显示加载状态
    this.setLoading(submitBtn, true);

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      });

      const result = await response.json();

      if (response.ok && result.code === 200) {
        // 登录成功
        const token = result.data.token;
        
        // 检查是否选择了"记住我"
        const rememberMe = formData.get('rememberMe');
        
        if (rememberMe) {
          // 如果选择了"记住我"，保存到 localStorage（持久存储，关闭浏览器后仍然存在）
          localStorage.setItem('auth_token', token);
          // 清除 sessionStorage 中的 token（如果存在）
          sessionStorage.removeItem('auth_token');
        } else {
          // 如果没有选择"记住我"，只保存到 sessionStorage（会话存储，关闭浏览器标签页后清除）
          sessionStorage.setItem('auth_token', token);
          // 清除 localStorage 中的 token（如果存在）
          localStorage.removeItem('auth_token');
        }
        
        // 后端已经设置了 cookie，但前端也设置一次作为备用
        // Cookie 会在页面跳转时自动发送给服务器
        const maxAge = rememberMe ? 7 * 24 * 60 * 60 : null; // 7天或会话
        const cookieValue = `auth_token=${token}; path=/; ${maxAge ? `max-age=${maxAge};` : ''} SameSite=Lax`;
        document.cookie = cookieValue;

        // 显示成功消息
        this.showMessage(messageDiv, 'Login successful! Redirecting...', 'success');

        // 延迟跳转（跳转后服务端渲染会更新导航栏）
        setTimeout(() => {
          window.location.href = '/';
        }, 1000);
      } else {
        // 登录失败
        const errorMsg = result.msg || 'Login failed. Please check your credentials.';
        this.showError('loginForm', 'username', errorMsg);
        this.showMessage(messageDiv, errorMsg, 'error');
      }
    } catch (error) {
      console.error('Login error:', error);
      this.showMessage(messageDiv, 'Network error. Please try again.', 'error');
    } finally {
      this.setLoading(submitBtn, false);
    }
  }

  /**
   * 处理注册
   */
  async handleRegister(form) {
    const submitBtn = document.getElementById('registerSubmitBtn');
    const messageDiv = document.getElementById('registerMessage');
    
    // 清除之前的错误信息
    this.clearErrors('registerForm');
    this.hideMessage(messageDiv);

    // 获取表单数据
    const formData = new FormData(form);
    const data = {
      username: formData.get('username').trim(),
      email: formData.get('email').trim().toLowerCase(),
      password: formData.get('password'),
      phone: formData.get('phone')?.trim() || null
    };

    const passwordConfirm = formData.get('passwordConfirm');

    // 基本验证
    if (!data.username || !data.email || !data.password) {
      this.showError('registerForm', 'username', 'Please fill in all required fields');
      return;
    }

    // 验证用户名
    if (data.username.length < 3 || data.username.length > 50) {
      this.showError('registerForm', 'username', 'Username must be between 3 and 50 characters');
      return;
    }

    // 验证邮箱格式
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      this.showError('registerForm', 'email', 'Please enter a valid email address');
      return;
    }

    // 验证密码
    if (data.password.length < 8) {
      this.showError('registerForm', 'password', 'Password must be at least 8 characters long');
      return;
    }

    if (!/(?=.*[a-zA-Z])(?=.*\d)/.test(data.password)) {
      this.showError('registerForm', 'password', 'Password must contain at least one letter and one number');
      return;
    }

    // 验证密码确认
    if (data.password !== passwordConfirm) {
      this.showError('registerForm', 'passwordConfirm', 'Passwords do not match');
      return;
    }

    // 显示加载状态
    this.setLoading(submitBtn, true);

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      });

      const result = await response.json();

      if (response.ok && result.code === 201) {
        // 注册成功
        this.showMessage(messageDiv, 'Registration successful! Please check your email to verify your account. Redirecting to login...', 'success');

        // 延迟跳转到登录页
        setTimeout(() => {
          window.location.href = '/login';
        }, 2000);
      } else {
        // 注册失败
        const errorMsg = result.msg || 'Registration failed. Please try again.';
        const field = this.getErrorField(result.errors || {});
        this.showError('registerForm', field, errorMsg);
        this.showMessage(messageDiv, errorMsg, 'error');
      }
    } catch (error) {
      console.error('Register error:', error);
      this.showMessage(messageDiv, 'Network error. Please try again.', 'error');
    } finally {
      this.setLoading(submitBtn, false);
    }
  }

  /**
   * 验证密码匹配
   */
  validatePasswordMatch(passwordInput, passwordConfirmInput) {
    const passwordError = document.getElementById('passwordConfirmError');
    if (passwordInput.value && passwordConfirmInput.value) {
      if (passwordInput.value !== passwordConfirmInput.value) {
        passwordConfirmInput.classList.add('error');
        if (passwordError) {
          passwordError.textContent = 'Passwords do not match';
          passwordError.classList.add('show');
        }
      } else {
        passwordConfirmInput.classList.remove('error');
        if (passwordError) {
          passwordError.classList.remove('show');
        }
      }
    }
  }

  /**
   * 显示错误信息
   */
  showError(formId, field, message) {
    const form = document.getElementById(formId);
    if (!form) return;

    const input = form.querySelector(`[name="${field}"]`);
    const errorElement = form.querySelector(`#${field}Error`) || form.querySelector(`[id*="${field}Error"]`);

    if (input) {
      input.classList.add('error');
    }

    if (errorElement) {
      errorElement.textContent = message;
      errorElement.classList.add('show');
    }
  }

  /**
   * 清除错误信息
   */
  clearErrors(formId) {
    const form = document.getElementById(formId);
    if (!form) return;

    const errorInputs = form.querySelectorAll('.error');
    errorInputs.forEach(input => input.classList.remove('error'));

    const errorMessages = form.querySelectorAll('.error-message');
    errorMessages.forEach(msg => {
      msg.classList.remove('show');
      msg.textContent = '';
    });
  }

  /**
   * 显示消息
   */
  showMessage(element, message, type = 'success') {
    if (!element) return;
    element.textContent = message;
    element.className = `auth-message ${type}`;
    element.style.display = 'block';
  }

  /**
   * 隐藏消息
   */
  hideMessage(element) {
    if (!element) return;
    element.style.display = 'none';
  }

  /**
   * 设置加载状态
   */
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

  /**
   * 从错误对象中获取字段名
   */
  getErrorField(errors) {
    if (errors.field) return errors.field;
    if (errors.username) return 'username';
    if (errors.email) return 'email';
    if (errors.password) return 'password';
    return 'username';
  }
}

// 页面加载完成后初始化
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    new Auth();
  });
} else {
  new Auth();
}

export default Auth;

