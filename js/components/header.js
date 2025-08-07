// Header Component
// Use window.Auth and window.Utils

class Header {
    constructor() {
        this.activeSection = 'home';
        this.isMenuOpen = false;
        this.init();
    }

    init() {
        this.render();
        this.bindEvents();
        this.updateActiveSection();
    }

    render() {
        const headerElement = document.getElementById('header');
        const isMobile = window.innerWidth < 1024;
        const hamburgerIcon = this.isMenuOpen ? 'x' : 'menu';
        headerElement.innerHTML = `
            <div class="header-container">
                <div class="header-content">
                    <div class="logo-container" id="home-nav-logo">
                        <div class="logo-icon">
                            <i data-lucide="map-pin"></i>
                        </div>
                        <h1 class="logo-text">TravelSpark</h1>
                    </div>
                    <!-- Desktop Navigation -->
                    <nav class="nav-desktop lg:flex">
                        ${this.renderNavItems()}
                        <button class="nav-item" data-section="logout" title="Logout">
                            <i data-lucide="log-out" class="nav-item-icon"></i>
                        </button>
                    </nav>
                    <!-- Hamburger -->
                    <button class="mobile-menu-btn lg:hidden" id="hamburger-btn">
                        <i data-lucide="${hamburgerIcon}" class="w-6 h-6"></i>
                    </button>
                </div>
                <!-- Mobile Navigation -->
                ${this.isMenuOpen ? this.renderMobileMenu(true) : ''}
                ${this.isMenuOpen ? '<div class="mobile-overlay lg:hidden" id="mobile-overlay"></div>' : ''}
            </div>
        `;
        if (window.lucide) {
            lucide.createIcons();
        }
    }

    renderNavItems() {
        const navItems = [
            { id: 'home', label: 'Discover', icon: 'map-pin' },
            { id: 'planning', label: 'Plan Trip', icon: 'calendar' },
            { id: 'journal', label: 'Journal', icon: 'heart' },
            { id: 'profile', label: 'Profile', icon: 'user' },
        ];

        return navItems.map(item => `
            <button class="nav-item ${this.activeSection === item.id ? 'active' : ''}" data-section="${item.id}">
                <i data-lucide="${item.icon}" class="nav-item-icon"></i>
                <span class="nav-item-text-full xl:inline hidden">${item.label}</span>
                <span class="nav-item-text-short xl:hidden">${item.label.split(' ')[0]}</span>
            </button>
        `).join('');
    }

    renderMobileMenu() {
        const navItems = [
            { id: 'home', label: 'Discover', icon: 'map-pin' },
            { id: 'planning', label: 'Plan Trip', icon: 'calendar' },
            { id: 'journal', label: 'Journal', icon: 'heart' },
            { id: 'profile', label: 'Profile', icon: 'user' },
            { id: 'logout', label: 'Logout', icon: 'log-out' }
        ];
        return `
            <div class="nav-mobile lg:hidden">
                <nav class="nav-mobile-list">
                    ${navItems.map(item => `
                        <button class="nav-mobile-item ${this.activeSection === item.id ? 'active' : ''}" data-section="${item.id}">
                            <i data-lucide="${item.icon}" class="nav-mobile-icon"></i>
                            <span class="font-medium">${item.label}</span>
                        </button>
                    `).join('')}
                </nav>
            </div>
        `;
    }

    bindEvents() {
        const headerElement = document.getElementById('header');
        // Hamburger open/close
        headerElement.addEventListener('click', (e) => {
            if (e.target.closest('#hamburger-btn')) {
                this.toggleMobileMenu();
            }
            if (e.target.closest('#mobile-overlay')) {
                this.closeMobileMenu();
            }
        });
        // Logo click - navigate to home
        headerElement.addEventListener('click', (e) => {
            if (e.target.closest('#home-nav-logo')) {
                this.setActiveSection('home');
                this.closeMobileMenu();
                return;
            }
        });
        // Navigation clicks
        headerElement.addEventListener('click', (e) => {
            const navItem = e.target.closest('[data-section]');
            if (navItem) {
                const section = navItem.dataset.section;
                if (section === 'logout') {
                    if (window.Auth && typeof window.Auth.signOutUser === 'function') {
                        window.Auth.signOutUser().then(() => window.location.href = './login-signup.html');
                    } else {
                        alert('Logout is temporarily unavailable. Please refresh the page.');
                    }
                    return;
                }
                this.setActiveSection(section);
                this.closeMobileMenu();
            }
        });
        // Scroll effect
        window.addEventListener('scroll', () => {
            const header = document.getElementById('header');
            if (window.scrollY > 10) {
                header.classList.add('header-scrolled');
            } else {
                header.classList.remove('header-scrolled');
            }
        });
        // Close mobile menu on outside click
        document.addEventListener('click', (e) => {
            if (!e.target.closest('#header') && this.isMenuOpen) {
                this.closeMobileMenu();
            }
        });
        // Close mobile menu on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isMenuOpen) {
                this.closeMobileMenu();
            }
        });
        // Logout (for legacy button)
        headerElement.addEventListener('click', (e) => {
            if (e.target.closest('#logout-btn')) {
                if (window.Auth && typeof window.Auth.signOutUser === 'function') {
                    window.Auth.signOutUser().then(() => window.location.href = 'login-signup.html');
                } else {
                    alert('Logout is temporarily unavailable. Please refresh the page.');
                }
            }
        });
    }

    toggleMobileMenu() {
        this.isMenuOpen = !this.isMenuOpen;
        this.render();
    }

    closeMobileMenu() {
        if (this.isMenuOpen) {
            this.isMenuOpen = false;
            this.render();
        }
    }

    setActiveSection(section) {
        this.activeSection = section;
        this.updateActiveSection();
        this.render();

        // Dispatch custom event for section change
        window.dispatchEvent(new CustomEvent('sectionChange', {
            detail: { section }
        }));
    }

    updateActiveSection() {
        // Hide all sections
        const sections = ['home', 'planning', 'journal', 'profile'];
        sections.forEach(section => {
            const element = document.getElementById(section);
            if (element) {
                if (section === this.activeSection) {
                    element.classList.remove('hidden');
                } else {
                    element.classList.add('hidden');
                }
            }
        });

        // Update URL without page reload
        if (this.activeSection !== 'home') {
            window.history.pushState(
                { section: this.activeSection }, 
                '', 
                `#${this.activeSection}`
            );
        } else {
            window.history.pushState({ section: 'home' }, '', '/');
        }
    }

    getActiveSection() {
        return this.activeSection;
    }
}

// Initialize header when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.headerInstance = new Header();
});

// Auth state watcher
window.Auth.watchAuthState((user) => {
    window.Auth.showAuthUI(user);
});