// Main Application Controller
(function checkAuthOnLoad() {
  // Only run on index.html (not login-signup.html)
  const isLoginPage = window.location.pathname.includes('login-signup.html');
  // Wait for Firebase Auth to be available
  function waitForAuth() {
    if (window.Auth && window.Auth.watchAuthState) {
      window.Auth.watchAuthState((user) => {
        if (!user && !isLoginPage) {
          window.location.href = 'login-signup.html';
        }
        // If user is logged in and on login page, redirect to index.html
        if (user && isLoginPage) {
          window.location.href = 'index.html';
        }
      });
    } else {
      setTimeout(waitForAuth, 50);
    }
  }
  waitForAuth();
})();

class TravelApp {
    constructor() {
        this.components = {};
        this.isInitialized = false;
        this.init();
    }

    async init() {
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.initialize());
        } else {
            this.initialize();
        }
    }

    initialize() {
        console.log('🚀 TravelSpark App initializing...');
        
        try {
            // Initialize app state
            this.initializeState();
            
            // Set up global event listeners
            this.setupGlobalEvents();
            
            // Initialize components (they initialize themselves via DOMContentLoaded)
            this.waitForComponents();
            
            // Set up inter-component communication
            this.setupComponentCommunication();
            
            // Handle initial navigation
            this.handleInitialNavigation();
            
            // Set up error handling
            this.setupErrorHandling();
            
            this.isInitialized = true;
            console.log('✅ TravelSpark App initialized successfully');
            
            // Show welcome message for new users
            this.showWelcomeMessage();
            
        } catch (error) {
            console.error('❌ Error initializing TravelSpark App:', error);
            this.handleInitializationError(error);
        }
    }

    initializeState() {
        // Initialize app-level state
        this.state = {
            currentUser: Storage.get('currentUser') || null,
            appSettings: Storage.get('appSettings') || this.getDefaultSettings(),
            isOnline: navigator.onLine,
            lastSync: Storage.get('lastSync') || null
        };

        // Initialize default data if first time
        this.initializeDefaultData();
    }

    getDefaultSettings() {
        return {
            theme: 'light',
            currency: 'USD',
            units: 'metric',
            notifications: true,
            autoSave: true,
            language: 'en'
        };
    }

    initializeDefaultData() {
        // Ensure we have default data in localStorage
        if (!Storage.get('userProfile')) {
            Storage.set('userProfile', DATA.userProfile);
        }
        
        if (!Storage.get('journalEntries')) {
            Storage.set('journalEntries', DATA.journalEntries);
        }
        
        if (!Storage.get('trips')) {
            Storage.set('trips', DATA.trips);
        }
        
        if (!Storage.get('achievements')) {
            Storage.set('achievements', DATA.achievements);
        }
        
        if (!Storage.get('travelStats')) {
            Storage.set('travelStats', DATA.travelStats);
        }
    }

    waitForComponents() {
        // Components initialize themselves, we just need to wait and store references
        const checkComponents = () => {
            this.components = {
                header: window.headerInstance,
                home: window.homeInstance,
                planning: window.planningInstance,
                journal: window.journalInstance,
                profile: window.profileInstance,
                footer: window.footerInstance,
                modals: window.modalsInstance
            };

            const allComponentsLoaded = Object.values(this.components).every(component => component !== undefined);
            
            if (allComponentsLoaded) {
                console.log('✅ All components loaded');
                this.onComponentsReady();
            } else {
                // Try again in 100ms
                setTimeout(checkComponents, 100);
            }
        };

        checkComponents();
    }

    onComponentsReady() {
        // Components are ready, set up inter-component communication
        this.setupComponentCommunication();
        
        // Trigger initial render updates
        this.updateAllComponents();
    }

    setupGlobalEvents() {
        // Handle section changes
        window.addEventListener('sectionChange', (e) => {
            this.handleSectionChange(e.detail.section);
        });

        // Handle online/offline status
        window.addEventListener('online', () => {
            this.state.isOnline = true;
            Utils.showToast('Connection restored', 'success');
        });

        window.addEventListener('offline', () => {
            this.state.isOnline = false;
            Utils.showToast('No internet connection', 'warning');
        });

        // Handle browser back/forward
        window.addEventListener('popstate', (e) => {
            if (e.state && e.state.section) {
                this.components.header?.setActiveSection(e.state.section);
            }
        });

        // Handle unload (save state)
        window.addEventListener('beforeunload', () => {
            this.saveAppState();
        });

        // Handle visibility change (tab focus/blur)
        document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'visible') {
                this.onAppFocus();
            } else {
                this.onAppBlur();
            }
        });

        // Handle resize for responsive updates
        window.addEventListener('resize', Utils.debounce(() => {
            this.handleResize();
        }, 300));
    }

    setupComponentCommunication() {
        // Set up cross-component event system
        this.eventBus = {
            events: {},
            
            on: (event, callback) => {
                if (!this.eventBus.events[event]) {
                    this.eventBus.events[event] = [];
                }
                this.eventBus.events[event].push(callback);
            },
            
            emit: (event, data) => {
                if (this.eventBus.events[event]) {
                    this.eventBus.events[event].forEach(callback => callback(data));
                }
            },
            
            off: (event, callback) => {
                if (this.eventBus.events[event]) {
                    this.eventBus.events[event] = this.eventBus.events[event].filter(cb => cb !== callback);
                }
            }
        };

        // Make event bus globally available
        window.eventBus = this.eventBus;

        // Set up specific component communications
        this.setupComponentEvents();
    }

    setupComponentEvents() {
        // Profile updates
        this.eventBus.on('profileUpdated', (profileData) => {
            // Update any components that depend on profile data
            console.log('Profile updated:', profileData);
        });

        // Trip updates
        this.eventBus.on('tripAdded', (tripData) => {
            // Update travel stats, achievements, etc.
            this.updateTravelStats();
            this.checkAchievements();
        });

        // Journal updates
        this.eventBus.on('journalEntryAdded', (entryData) => {
            // Update travel stats
            this.updateTravelStats();
            this.checkAchievements();
        });

        // Destination liked
        this.eventBus.on('destinationLiked', (destinationId) => {
            // Could update recommendations, etc.
            console.log('Destination liked:', destinationId);
        });
    }

    handleSectionChange(section) {
        console.log(`📍 Navigating to section: ${section}`);
        
        // Update app state
        this.state.currentSection = section;
        
        // Analytics (in a real app)
        this.trackPageView(section);
        
        // Update any section-specific logic
        this.updateSectionSpecificFeatures(section);
    }

    updateSectionSpecificFeatures(section) {
        // Update features based on active section
        switch (section) {
            case 'home':
                // Could refresh recommendations, deals, etc.
                break;
            case 'planning':
                // Could refresh trip data, weather updates, etc.
                break;
            case 'journal':
                // Could check for new photos, sync entries, etc.
                break;
            case 'profile':
                // Could refresh stats, achievements, etc.
                break;
        }
    }

    handleInitialNavigation() {
        // Handle initial URL hash
        const hash = window.location.hash.slice(1);
        const validSections = ['home', 'planning', 'journal', 'profile'];
        
        if (hash && validSections.includes(hash)) {
            // Navigate to hash section
            setTimeout(() => {
                this.components.header?.setActiveSection(hash);
            }, 100);
        }
    }

    setupErrorHandling() {
        // Global error handler
        window.addEventListener('error', (e) => {
            console.error('Global error:', e.error);
            this.handleError(e.error);
        });

        // Unhandled promise rejections
        window.addEventListener('unhandledrejection', (e) => {
            console.error('Unhandled promise rejection:', e.reason);
            this.handleError(e.reason);
        });
    }

    handleError(error) {
        // Log error (in a real app, send to error tracking service)
        console.error('App error:', error);
        
        // Show user-friendly error message
        Utils.showToast('Something went wrong. Please try again.', 'error');
        
        // Could show error modal for critical errors
        if (this.isCriticalError(error)) {
            this.showCriticalErrorModal(error);
        }
    }

    isCriticalError(error) {
        // Determine if error is critical
        const criticalMessages = ['network', 'storage', 'critical'];
        return criticalMessages.some(msg => 
            error.message?.toLowerCase().includes(msg)
        );
    }

    showCriticalErrorModal(error) {
        // Show modal for critical errors
        if (this.components.modals) {
            // Could create a specific error modal
            Utils.showToast('Critical error occurred. Please refresh the page.', 'error');
        }
    }

    handleInitializationError(error) {
        // Handle initialization errors
        document.body.innerHTML = `
            <div style="display: flex; align-items: center; justify-content: center; height: 100vh; flex-direction: column; font-family: Arial, sans-serif;">
                <h1 style="color: #ef4444; margin-bottom: 1rem;">Something went wrong</h1>
                <p style="color: #6b7280; margin-bottom: 2rem;">Unable to initialize the application.</p>
                <button onclick="location.reload()" style="background: #2563eb; color: white; padding: 0.5rem 1rem; border: none; border-radius: 0.5rem; cursor: pointer;">
                    Reload Page
                </button>
            </div>
        `;
    }

    updateAllComponents() {
        // Trigger updates across all components
        Object.values(this.components).forEach(component => {
            if (component && typeof component.refresh === 'function') {
                component.refresh();
            }
        });
    }

    updateTravelStats() {
        // Update travel statistics based on current data
        const journalEntries = Storage.get('journalEntries') || [];
        const trips = Storage.get('trips') || [];
        
        const newStats = {
            journalEntries: journalEntries.length,
            totalTrips: trips.length,
            // Could calculate other stats
        };

        this.components.profile?.updateTravelStats(newStats);
    }

    checkAchievements() {
        // Check if user has earned new achievements
        const stats = this.components.profile?.getTravelStats() || {};
        
        // Example achievement checks
        if (stats.journalEntries >= 10 && this.components.profile) {
            this.components.profile.earnAchievement(4); // Storyteller
        }
        
        if (stats.totalTrips >= 10 && this.components.profile) {
            this.components.profile.earnAchievement(5); // Globe Trotter
        }
    }

    showWelcomeMessage() {
        // Show welcome message for new users
        const hasVisited = Storage.get('hasVisited');
        
        if (!hasVisited) {
            setTimeout(() => {
                Utils.showToast('Welcome to TravelSpark! Start by discovering your next destination.', 'success');
                Storage.set('hasVisited', true);
            }, 1000);
        }
    }

    saveAppState() {
        // Save current app state
        Storage.set('appState', {
            currentSection: this.state.currentSection,
            lastVisit: Date.now(),
            sessionDuration: Date.now() - this.state.sessionStart
        });
    }

    onAppFocus() {
        // Handle app gaining focus
        console.log('App gained focus');
        
        // Could refresh data, check for updates, etc.
        if (this.state.isOnline) {
            this.checkForUpdates();
        }
    }

    onAppBlur() {
        // Handle app losing focus
        console.log('App lost focus');
        
        // Save current state
        this.saveAppState();
    }

    handleResize() {
        // Handle window resize
        console.log('Window resized');
        
        // Could update layouts, refresh components, etc.
        this.updateAllComponents();
    }

    checkForUpdates() {
        // Check for app/data updates (in a real app)
        console.log('Checking for updates...');
    }

    trackPageView(section) {
        // Analytics tracking (in a real app)
        console.log(`📊 Page view: ${section}`);
        
        // Could send to analytics service
        // analytics.track('page_view', { section });
    }

    // Public API for other components
    getState() {
        return { ...this.state };
    }

    updateState(newState) {
        this.state = { ...this.state, ...newState };
    }

    getComponent(name) {
        return this.components[name];
    }

    isReady() {
        return this.isInitialized;
    }

    // Development helpers
    debug() {
        return {
            state: this.state,
            components: Object.keys(this.components),
            storage: {
                userProfile: Storage.get('userProfile'),
                journalEntries: Storage.get('journalEntries'),
                trips: Storage.get('trips'),
                achievements: Storage.get('achievements'),
                travelStats: Storage.get('travelStats')
            }
        };
    }

    reset() {
        // Reset app to initial state (for testing)
        if (confirm('Are you sure you want to reset all data?')) {
            localStorage.clear();
            location.reload();
        }
    }
}

// Initialize the app
const app = new TravelApp();

// Make app globally available for debugging
window.travelApp = app;

// Export for potential module use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = TravelApp;
}