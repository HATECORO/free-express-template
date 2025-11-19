export default class Common {
    constructor() {
        this.initLazyLoad();
        this.initUserNav();
    }
    
    initLazyLoad() {
        console.log('in  common');
    }
    
    // Initialize user navigation
    // Note: User info is now rendered server-side via Handlebars
    // This function only handles logout, username truncation, and mobile sidebar
    async initUserNav() {
        console.log('[Common] initUserNav called');
        
        // Wait for DOM to be fully ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                this.setupUserNav();
            });
        } else {
            this.setupUserNav();
        }
    }
    
    setupUserNav() {
        // Use setTimeout to ensure DOM is fully rendered
        setTimeout(() => {
            const userMenu = document.getElementById('userMenu');
            const userName = document.getElementById('userName');
            const logoutBtn = document.getElementById('logoutBtn');
            
            console.log('[Common] setupUserNav - elements found:', {
                userMenu: !!userMenu,
                userName: !!userName,
                logoutBtn: !!logoutBtn,
                logoutBtnId: logoutBtn ? logoutBtn.id : 'not found'
            });
            
            // Desktop logout handler - only need logoutBtn, userMenu is optional
            if (logoutBtn) {
                // Truncate username to max 4 characters if needed
                if (userName) {
                    const username = userName.textContent.trim();
                    if (username.length > 4) {
                        userName.textContent = username.substring(0, 4) + '...';
                    }
                }
                
                // Store reference to handleLogout for cleanup
                const handleLogout = (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    console.log('[Common] Desktop logout button clicked', e);
                    this.handleLogout();
                    return false;
                };
                
                // Remove any existing listeners by cloning
                const newLogoutBtn = logoutBtn.cloneNode(true);
                logoutBtn.parentNode.replaceChild(newLogoutBtn, logoutBtn);
                
                // Get the new button reference
                const actualLogoutBtn = document.getElementById('logoutBtn');
                
                if (actualLogoutBtn) {
                    // Add event listener
                    actualLogoutBtn.addEventListener('click', handleLogout, true); // Use capture phase
                    
                    // Also set onclick as fallback
                    actualLogoutBtn.onclick = handleLogout;
                    
                    // Test if button is clickable
                    console.log('[Common] Logout button event listener attached', {
                        button: actualLogoutBtn,
                        hasOnclick: !!actualLogoutBtn.onclick,
                        disabled: actualLogoutBtn.disabled,
                        style: actualLogoutBtn.style.cssText
                    });
                } else {
                    console.error('[Common] Failed to find logout button after cloning');
                }
            } else {
                console.warn('[Common] Logout button or user menu elements not found', {
                    userMenu: !!userMenu,
                    userName: !!userName,
                    logoutBtn: !!logoutBtn
                });
            }
            
            // Mobile sidebar handlers
            this.initMobileSidebar();
        }, 100);
    }
    
    // Initialize mobile sidebar
    initMobileSidebar() {
        const mobileMenuToggle = document.getElementById('mobileMenuToggle');
        const mobileSidebar = document.getElementById('mobileSidebar');
        const mobileSidebarOverlay = document.getElementById('mobileSidebarOverlay');
        const mobileSidebarClose = document.getElementById('mobileSidebarClose');
        const mobileLogoutBtn = document.getElementById('mobileLogoutBtn');
        
        if (!mobileMenuToggle || !mobileSidebar) {
            return; // Mobile sidebar elements not found (user not logged in)
        }
        
        // Toggle sidebar
        const toggleSidebar = () => {
            mobileSidebar.classList.toggle('active');
            mobileMenuToggle.classList.toggle('active');
            // Prevent body scroll when sidebar is open
            if (mobileSidebar.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        };
        
        // Open sidebar
        mobileMenuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleSidebar();
        });
        
        // Close sidebar
        const closeSidebar = () => {
            mobileSidebar.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
            document.body.style.overflow = '';
        };
        
        if (mobileSidebarOverlay) {
            mobileSidebarOverlay.addEventListener('click', closeSidebar);
        }
        
        if (mobileSidebarClose) {
            mobileSidebarClose.addEventListener('click', closeSidebar);
        }
        
        // Mobile logout handler
        if (mobileLogoutBtn) {
            mobileLogoutBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                closeSidebar();
                // Use setTimeout to ensure sidebar closes before logout
                setTimeout(() => {
                    this.handleLogout();
                }, 100);
            });
        }
        
        // Close sidebar when clicking on menu links
        const menuLinks = mobileSidebar.querySelectorAll('.mobile-menu-link');
        menuLinks.forEach(link => {
            link.addEventListener('click', () => {
                closeSidebar();
            });
        });
        
        // Close sidebar when clicking outside
        document.addEventListener('click', (e) => {
            if (mobileSidebar.classList.contains('active')) {
                const sidebarContent = mobileSidebar.querySelector('.mobile-sidebar-content');
                if (sidebarContent && !sidebarContent.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
                    closeSidebar();
                }
            }
        });
        
        // Close sidebar on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && mobileSidebar.classList.contains('active')) {
                closeSidebar();
            }
        });
    }
    
    handleLogout() {
        console.log('[Common] handleLogout called');
        
        // Clear tokens from storage
        localStorage.removeItem('auth_token');
        sessionStorage.removeItem('auth_token');
        
        // Clear cookie by setting it to expire
        document.cookie = 'auth_token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
        
        // Dispatch custom event to notify other modules
        document.dispatchEvent(new CustomEvent('userLoggedOut'));
        
        // Reload page to update navigation (server-side rendering will update header)
        window.location.href = '/';
    }
}

