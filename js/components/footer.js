// Footer Component
class Footer {
    constructor() {
        this.init();
    }

    init() {
        this.render();
        this.bindEvents();
    }

    render() {
        const footerElement = document.getElementById('footer');
        footerElement.innerHTML = `
            <footer class="footer">
                <div class="footer-content">
                    <div class="footer-grid">
                        <!-- Brand Section -->
                        <div class="footer-brand">
                            <div class="footer-logo">
                                <div class="footer-logo-icon">
                                    <i data-lucide="map-pin" class="w-6 h-6"></i>
                                </div>
                                <h3 class="footer-logo-text">TravelSpark</h3>
                            </div>
                            <p class="footer-description">
                                Discover your next adventure with personalized travel recommendations, 
                                planning tools, and unforgettable experiences tailored just for you.
                            </p>
                            <div class="footer-social">
                                <a href="#" class="footer-social-link">
                                    <i data-lucide="facebook" class="w-5 h-5"></i>
                                </a>
                                <a href="#" class="footer-social-link">
                                    <i data-lucide="twitter" class="w-5 h-5"></i>
                                </a>
                                <a href="#" class="footer-social-link instagram">
                                    <i data-lucide="instagram" class="w-5 h-5"></i>
                                </a>
                                <a href="#" class="footer-social-link youtube">
                                    <i data-lucide="youtube" class="w-5 h-5"></i>
                                </a>
                            </div>
                        </div>

                        <!-- Quick Links -->
                        <div class="footer-section">
                            <h4 class="footer-section-title">Quick Links</h4>
                            <div class="footer-links">
                                <a href="#" class="footer-link" data-section="home">Discover Destinations</a>
                                <a href="#" class="footer-link" data-section="planning">Plan Your Trip</a>
                                <a href="#" class="footer-link" data-section="journal">Travel Journal</a>
                                <a href="#" class="footer-link">Travel Deals</a>
                                <a href="#" class="footer-link">Community</a>
                                <a href="#" class="footer-link">Travel Tips</a>
                            </div>
                        </div>

                        <!-- Support -->
                        <div class="footer-section">
                            <h4 class="footer-section-title">Support</h4>
                            <div class="footer-links">
                                <a href="#" class="footer-link">Help Center</a>
                                <a href="#" class="footer-link">Contact Us</a>
                                <a href="#" class="footer-link">Privacy Policy</a>
                                <a href="#" class="footer-link">Terms of Service</a>
                                <a href="#" class="footer-link">Cookie Policy</a>
                                <a href="#" class="footer-link">FAQ</a>
                            </div>
                        </div>

                        <!-- Contact Info -->
                        <div class="footer-section">
                            <h4 class="footer-section-title">Get in Touch</h4>
                            <div class="footer-contact">
                                <div class="footer-contact-item">
                                    <i data-lucide="mail" class="footer-contact-icon"></i>
                                    <span class="footer-contact-text">hello@travelspark.com</span>
                                </div>
                                <div class="footer-contact-item">
                                    <i data-lucide="phone" class="footer-contact-icon"></i>
                                    <span class="footer-contact-text">+1 (555) 123-4567</span>
                                </div>
                                <div class="footer-contact-item">
                                    <i data-lucide="map-pin" class="footer-contact-icon"></i>
                                    <span class="footer-contact-text">
                                        123 Travel Street<br />
                                        San Francisco, CA 94102
                                    </span>
                                </div>
                            </div>
                            
                            <!-- Newsletter Signup -->
                            <div class="footer-newsletter">
                                <h5 class="footer-newsletter-title">Stay Updated</h5>
                                <form class="footer-newsletter-form" id="newsletter-form">
                                    <input
                                        type="email"
                                        placeholder="Your email"
                                        class="footer-newsletter-input"
                                        required
                                    />
                                    <button type="submit" class="footer-newsletter-btn">
                                        <i data-lucide="mail" class="w-4 h-4"></i>
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>

                    <!-- Bottom Bar -->
                    <div class="footer-bottom">
                        <p class="footer-copyright">
                            © 2024 TravelSpark. All rights reserved.
                        </p>
                        <div class="footer-bottom-links">
                            <a href="#" class="footer-bottom-link">Privacy</a>
                            <a href="#" class="footer-bottom-link">Terms</a>
                            <a href="#" class="footer-bottom-link">Cookies</a>
                        </div>
                    </div>
                </div>
            </footer>
        `;

        // Initialize Lucide icons
        if (window.lucide) {
            lucide.createIcons();
        }
    }

    bindEvents() {
        const footerElement = document.getElementById('footer');

        // Section navigation from footer links
        footerElement.addEventListener('click', (e) => {
            if (e.target.closest('[data-section]')) {
                e.preventDefault();
                const section = e.target.closest('[data-section]').dataset.section;
                if (window.headerInstance) {
                    window.headerInstance.setActiveSection(section);
                }
            }
        });

        // Newsletter form submission
        footerElement.addEventListener('submit', (e) => {
            if (e.target.id === 'newsletter-form') {
                e.preventDefault();
                this.handleNewsletterSignup(e.target);
            }
        });

        // Social link clicks
        footerElement.addEventListener('click', (e) => {
            if (e.target.closest('.footer-social-link')) {
                e.preventDefault();
                this.handleSocialClick(e.target.closest('.footer-social-link'));
            }
        });

        // Support link clicks
        footerElement.addEventListener('click', (e) => {
            if (e.target.closest('.footer-link:not([data-section])')) {
                e.preventDefault();
                this.handleSupportClick(e.target.closest('.footer-link'));
            }
        });
    }

    handleNewsletterSignup(form) {
        const emailInput = form.querySelector('input[type="email"]');
        const email = emailInput.value.trim();

        if (!Utils.validateEmail(email)) {
            Utils.showToast('Please enter a valid email address', 'error');
            return;
        }

        // Simulate newsletter signup
        const button = form.querySelector('button');
        const originalContent = button.innerHTML;
        
        button.innerHTML = '<div class="spinner"></div>';
        button.disabled = true;

        setTimeout(() => {
            // Simulate success
            Utils.showToast('Successfully subscribed to newsletter!', 'success');
            emailInput.value = '';
            
            button.innerHTML = originalContent;
            button.disabled = false;

            // Store email in localStorage for demo purposes
            const subscribers = Storage.get('newsletterSubscribers') || [];
            if (!subscribers.includes(email)) {
                subscribers.push(email);
                Storage.set('newsletterSubscribers', subscribers);
            }
        }, 1500);
    }

    handleSocialClick(link) {
        const iconElement = link.querySelector('[data-lucide]');
        const platform = iconElement ? iconElement.getAttribute('data-lucide') : 'social';
        
        Utils.showToast(`Opening ${platform} page...`, 'info');
        
        // In a real app, these would be actual social media URLs
        const socialUrls = {
            facebook: 'https://facebook.com/travelspark',
            twitter: 'https://twitter.com/travelspark',
            instagram: 'https://instagram.com/travelspark',
            youtube: 'https://youtube.com/travelspark'
        };

        if (socialUrls[platform]) {
            // Would open in new tab: window.open(socialUrls[platform], '_blank');
            console.log(`Would open: ${socialUrls[platform]}`);
        }
    }

    handleSupportClick(link) {
        const linkText = link.textContent.trim();
        
        switch (linkText) {
            case 'Help Center':
                Utils.showToast('Opening Help Center...', 'info');
                break;
            case 'Contact Us':
                Utils.showToast('Opening Contact form...', 'info');
                break;
            case 'Privacy Policy':
                this.showPrivacyPolicy();
                break;
            case 'Terms of Service':
                this.showTermsOfService();
                break;
            case 'Cookie Policy':
                this.showCookiePolicy();
                break;
            case 'FAQ':
                this.showFAQ();
                break;
            default:
                Utils.showToast(`Opening ${linkText}...`, 'info');
        }
    }

    showPrivacyPolicy() {
        Utils.showToast('Privacy Policy feature coming soon!', 'info');
        // Could show modal with privacy policy content
    }

    showTermsOfService() {
        Utils.showToast('Terms of Service feature coming soon!', 'info');
        // Could show modal with terms content
    }

    showCookiePolicy() {
        Utils.showToast('Cookie Policy feature coming soon!', 'info');
        // Could show modal with cookie policy content
    }

    showFAQ() {
        Utils.showToast('FAQ feature coming soon!', 'info');
        // Could navigate to FAQ section or show modal
    }

    // Utility methods
    getNewsletterSubscribers() {
        return Storage.get('newsletterSubscribers') || [];
    }

    unsubscribeFromNewsletter(email) {
        const subscribers = this.getNewsletterSubscribers();
        const filteredSubscribers = subscribers.filter(sub => sub !== email);
        Storage.set('newsletterSubscribers', filteredSubscribers);
        Utils.showToast('Successfully unsubscribed from newsletter', 'success');
    }

    // For admin/analytics
    getFooterStats() {
        return {
            newsletterSubscribers: this.getNewsletterSubscribers().length,
            // Could track clicks, etc.
        };
    }
}

// Initialize footer when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.footerInstance = new Footer();
});