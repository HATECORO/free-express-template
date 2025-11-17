export default class Common {
    constructor() {
        this.initLazyLoad();
        this.initUserNav();
    }
    
    initLazyLoad() {
        console.log('in  common');
    }
    
    // Initialize user navigation (show/hide login based on auth status)
    async initUserNav() {
        const token = localStorage.getItem('auth_token') || sessionStorage.getItem('auth_token');
        const navLogin = document.getElementById('navLogin');
        const userMenu = document.getElementById('userMenu');
        const userName = document.getElementById('userName');
        const logoutBtn = document.getElementById('logoutBtn');
        
        if (!navLogin || !userMenu || !userName || !logoutBtn) {
            return; // Navigation elements not found
        }
        
        if (token) {
            // User is logged in, try to get user info
            try {
                const response = await fetch('/api/auth/me', {
                    method: 'GET',
                    headers: {
                        'x-token': token,
                        'Authorization': `Bearer ${token}`
                    }
                });
                
                if (response.ok) {
                    const result = await response.json();
                    if (result.code === 200 && result.data && result.data.user) {
                        // Show user menu, hide login
                        navLogin.style.display = 'none';
                        userMenu.style.display = 'flex';
                        // Display username, max 5 characters
                        const username = result.data.user.username || 'User';
                        userName.textContent = username.length > 5 ? username.substring(0, 5) + '...' : username;
                    } else {
                        // Token invalid, show login
                        this.showLogin(navLogin, userMenu);
                    }
                } else {
                    // Token invalid, show login
                    this.showLogin(navLogin, userMenu);
                }
            } catch (error) {
                console.error('Failed to get user info:', error);
                // On error, show login
                this.showLogin(navLogin, userMenu);
            }
        } else {
            // No token, show login
            this.showLogin(navLogin, userMenu);
        }
        
        // Add logout handler
        logoutBtn.addEventListener('click', () => {
            this.handleLogout();
        });
    }
    
    showLogin(navLogin, userMenu) {
        navLogin.style.display = 'block';
        userMenu.style.display = 'none';
    }
    
    handleLogout() {
        // Clear tokens
        localStorage.removeItem('auth_token');
        sessionStorage.removeItem('auth_token');
        
        // Dispatch custom event to notify other modules
        document.dispatchEvent(new CustomEvent('userLoggedOut'));
        
        // Reload page to update navigation
        window.location.href = '/';
    }
}

