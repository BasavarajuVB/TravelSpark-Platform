// Home Component
class Home {
    constructor() {
        this.searchQuery = '';
        this.likedDestinations = Storage.get('likedDestinations') || [];
        this.filteredDestinations = [...DATA.destinations];
        this.selectedDestination = null;
        this.showFilters = false;
        this.activeFilters = {
            budget: [],
            climate: [],
            activities: [],
            duration: []
        };
        this.init();
    }

    init() {
        this.render();
        this.bindEvents();
        this.applyFilters();
    }

    render() {
        const homeElement = document.getElementById('home');
        homeElement.innerHTML = `
            ${this.renderHeroSection()}
            ${this.renderMainContent()}
            ${this.renderFilterPanel()}
        `;

        // Initialize Lucide icons
        if (window.lucide) {
            lucide.createIcons();
        }
    }

    renderHeroSection() {
        return `
            <div class="hero-section">
                <div class="hero-overlay"></div>
                <div class="hero-content">
                    <div class="hero-text">
                        <h1 class="hero-title">
                            Discover Your Next
                            <span class="block text-yellow-300 adventure-text mt-1">Adventure</span>
                        </h1>
                        <p class="hero-subtitle">
                            Personalized travel recommendations, planning tools, and unforgettable experiences await you.
                        </p>
                        <div class="hero-search-container">
                            <div class="hero-search-wrapper">
                                <i data-lucide="search" class="hero-search-icon"></i>
                                <input
                                    type="text"
                                    placeholder="Where do you want to go?"
                                    value="${this.searchQuery}"
                                    class="hero-search-input"
                                    id="hero-search"
                                />
                            </div>
                            <button class="hero-filter-btn" id="hero-filter-btn">
                                <i data-lucide="filter" class="w-5 h-5"></i>
                                <span>Filters</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    renderMainContent() {
        const trendingDestinations = DATA.destinations.slice(0, 3);
        
        return `
            <div class="main-content">
                <!-- Trending Section -->
                <div class="trending-section">
                    <div class="trending-header">
                        <i data-lucide="trending-up" class="w-6 h-6 text-orange-500"></i>
                        <h2 class="trending-title">Trending Destinations</h2>
                    </div>
                    <div class="trending-grid">
                        ${trendingDestinations.map(destination => this.renderDestinationCard(destination, true)).join('')}
                    </div>
                </div>

                <!-- Main Content Grid -->
                <div class="destinations-content">
                    <!-- Desktop Filters Sidebar -->
                    <div class="destinations-sidebar">
                        <div class="sticky top-20">
                            ${this.renderDesktopFilters()}
                        </div>
                    </div>

                    <!-- Destinations Main Content -->
                    <div class="destinations-main">
                        <div class="destinations-header">
                            <h2 class="destinations-title">All Destinations</h2>
                            <div class="destinations-meta">
                                <span>${this.filteredDestinations.length} destinations</span>
                                <button class="mobile-filter-btn xl:hidden" id="mobile-filter-btn">
                                    <i data-lucide="filter" class="w-3 h-3"></i>
                                    <span>Filter</span>
                                </button>
                            </div>
                        </div>
                        
                        <div class="destinations-grid">
                            ${this.renderDestinationsGrid()}
                        </div>

                        ${this.renderNoResults()}
                    </div>
                </div>
            </div>
        `;
    }

    renderDestinationCard(destination, isTrending = false) {
        const isLiked = this.likedDestinations.includes(destination.id);
        
        return `
            <div class="destination-card" data-destination-id="${destination.id}">
                <div class="destination-image-container">
                    <img
                        src="${destination.image}"
                        alt="${destination.name}"
                        class="destination-image"
                        loading="lazy"
                    />
                    
                    <div class="destination-actions">
                        <button class="action-btn like-btn ${isLiked ? 'liked' : ''}" data-destination-id="${destination.id}">
                            <i data-lucide="heart" class="w-4 h-4 ${isLiked ? 'fill-current' : ''}"></i>
                        </button>
                        <button class="action-btn share-btn" data-destination-id="${destination.id}">
                            <i data-lucide="share-2" class="w-4 h-4"></i>
                        </button>
                    </div>

                    <div class="destination-price-badge">
                        <span class="text-sm font-semibold text-green-600">${destination.priceRange}</span>
                    </div>

                    ${isTrending ? '<div class="trending-badge">Trending</div>' : ''}
                </div>

                <div class="destination-content">
                    <div class="destination-header">
                        <div class="destination-info">
                            <h3>${destination.name}</h3>
                            <div class="destination-location">
                                <i data-lucide="map-pin" class="w-4 h-4"></i>
                                <span>${destination.country}</span>
                            </div>
                        </div>
                        <div class="destination-rating">
                            <i data-lucide="star" class="w-4 h-4 text-yellow-400 fill-current"></i>
                            <span class="text-sm font-semibold">${destination.rating}</span>
                            <span class="text-xs text-gray-500 ml-1">(${destination.reviewCount})</span>
                        </div>
                    </div>

                    <p class="destination-description line-clamp-2">${destination.description}</p>

                    <div class="destination-highlights">
                        ${destination.highlights.slice(0, 3).map(highlight => `
                            <span class="highlight-tag">${highlight}</span>
                        `).join('')}
                    </div>

                    <div class="destination-footer">
                        <div class="destination-meta-item">
                            <i data-lucide="calendar" class="w-4 h-4"></i>
                            <span class="text-sm">${destination.bestTime}</span>
                        </div>
                        <div class="destination-meta-item">
                            <i data-lucide="dollar-sign" class="w-4 h-4"></i>
                            <span class="text-sm">${destination.budget}</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    renderDestinationsGrid() {
        if (this.filteredDestinations.length === 0) {
            return '';
        }

        return this.filteredDestinations.map(destination => 
            this.renderDestinationCard(destination)
        ).join('');
    }

    renderNoResults() {
        if (this.filteredDestinations.length > 0) {
            return '';
        }

        const hasActiveFilters = this.searchQuery || 
            Object.values(this.activeFilters).some(arr => arr.length > 0);

        if (!hasActiveFilters) {
            return '';
        }

        return `
            <div class="no-results">
                <div class="no-results-icon">
                    <i data-lucide="search" class="w-16 h-16 mx-auto mb-4"></i>
                </div>
                <h3 class="no-results-title">No destinations found</h3>
                <p class="no-results-text">Try adjusting your search or filters to find more destinations.</p>
            </div>
        `;
    }

    renderDesktopFilters() {
        return `
            <div class="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
                <div class="flex items-center space-x-2 mb-6">
                    <i data-lucide="filter" class="w-5 h-5 text-blue-600"></i>
                    <h2 class="text-xl font-semibold">Filters</h2>
                    ${this.getActiveFilterCount() > 0 ? `
                        <span class="bg-blue-100 text-blue-600 text-xs px-2 py-1 rounded-full">
                            ${this.getActiveFilterCount()}
                        </span>
                    ` : ''}
                </div>

                <!-- Search -->
                <div class="mb-6">
                    <label class="block text-sm font-medium text-gray-700 mb-2">
                        Search Destinations
                    </label>
                    <div class="relative">
                        <i data-lucide="search" class="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400"></i>
                        <input
                            type="text"
                            value="${this.searchQuery}"
                            placeholder="Type destination name..."
                            class="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                            id="desktop-search"
                        />
                    </div>
                </div>

                ${this.renderFilterCategories()}

                ${this.getActiveFilterCount() > 0 ? `
                    <button class="w-full py-2.5 px-4 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors font-medium" id="clear-filters">
                        Clear All Filters
                    </button>
                ` : ''}
            </div>
        `;
    }

    renderFilterCategories() {
        return Object.entries(DATA.filterOptions).map(([category, options]) => `
            <div class="mb-6">
                <h3 class="text-base font-medium text-gray-700 mb-3 capitalize">${category}</h3>
                <div class="space-y-2">
                    ${options.map(option => `
                        <label class="flex items-center space-x-3 cursor-pointer">
                            <input
                                type="checkbox"
                                ${this.activeFilters[category].includes(option) ? 'checked' : ''}
                                class="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                                data-category="${category}"
                                data-value="${option}"
                            />
                            <span class="text-base text-gray-700">${option}</span>
                        </label>
                    `).join('')}
                </div>
            </div>
        `).join('');
    }

    renderFilterPanel() {
        if (!this.showFilters) return '';

        return `
            <div class="fixed inset-0 z-50 xl:hidden" id="filter-panel">
                <div class="absolute inset-0 bg-black/50" id="filter-backdrop"></div>
                
                <div class="absolute right-0 top-0 h-full w-80 sm:w-96 bg-white shadow-xl">
                    <div class="p-6 h-full overflow-y-auto">
                        <div class="flex items-center justify-between mb-6">
                            <div class="flex items-center space-x-2">
                                <i data-lucide="filter" class="w-5 h-5 text-blue-600"></i>
                                <h2 class="text-xl font-semibold">Filters</h2>
                                ${this.getActiveFilterCount() > 0 ? `
                                    <span class="bg-blue-100 text-blue-600 text-xs px-2 py-1 rounded-full">
                                        ${this.getActiveFilterCount()}
                                    </span>
                                ` : ''}
                            </div>
                            <button class="p-2 hover:bg-gray-100 rounded-lg transition-colors" id="close-filter-panel">
                                <i data-lucide="x" class="w-5 h-5"></i>
                            </button>
                        </div>

                        <!-- Search -->
                        <div class="mb-6">
                            <label class="block text-sm font-medium text-gray-700 mb-2">
                                Search Destinations
                            </label>
                            <div class="relative">
                                <i data-lucide="search" class="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400"></i>
                                <input
                                    type="text"
                                    value="${this.searchQuery}"
                                    placeholder="Type destination name..."
                                    class="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                                    id="mobile-search"
                                />
                            </div>
                        </div>

                        ${this.renderFilterCategories()}

                        ${this.getActiveFilterCount() > 0 ? `
                            <button class="w-full py-2.5 px-4 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors font-medium" id="clear-filters-mobile">
                                Clear All Filters
                            </button>
                        ` : ''}
                    </div>
                </div>
            </div>
        `;
    }

    bindEvents() {
        const homeElement = document.getElementById('home');

        // Search input events
        const heroSearch = document.getElementById('hero-search');
        if (heroSearch) {
            heroSearch.addEventListener('input', Utils.debounce((e) => {
                this.searchQuery = e.target.value;
                this.applyFilters();
                this.updateSearchInputs();
            }, 300));
        }

        // Filter button events
        homeElement.addEventListener('click', (e) => {
            if (e.target.closest('#hero-filter-btn') || e.target.closest('#mobile-filter-btn')) {
                this.showFilters = true;
                this.render();
            }

            if (e.target.closest('#close-filter-panel') || e.target.closest('#filter-backdrop')) {
                this.showFilters = false;
                this.render();
            }

            // Like button
            if (e.target.closest('.like-btn')) {
                const destinationId = e.target.closest('.like-btn').dataset.destinationId;
                this.toggleLike(destinationId);
            }

            // Share button
            if (e.target.closest('.share-btn')) {
                const destinationId = e.target.closest('.share-btn').dataset.destinationId;
                this.shareDestination(destinationId);
            }

            // Destination card click
            if (e.target.closest('.destination-card') && !e.target.closest('.action-btn')) {
                const destinationId = e.target.closest('.destination-card').dataset.destinationId;
                this.openDestinationModal(destinationId);
            }

            // Clear filters
            if (e.target.closest('#clear-filters') || e.target.closest('#clear-filters-mobile')) {
                this.clearAllFilters();
            }
        });

        // Filter checkbox events
        homeElement.addEventListener('change', (e) => {
            if (e.target.type === 'checkbox' && e.target.dataset.category) {
                const category = e.target.dataset.category;
                const value = e.target.dataset.value;
                this.toggleFilter(category, value);
            }
        });

        // Desktop and mobile search events
        homeElement.addEventListener('input', (e) => {
            if (e.target.id === 'desktop-search' || e.target.id === 'mobile-search') {
                this.searchQuery = e.target.value;
                this.applyFilters();
                this.updateSearchInputs();
            }
        });
    }

    toggleFilter(category, value) {
        const categoryFilters = this.activeFilters[category];
        const index = categoryFilters.indexOf(value);
        
        if (index > -1) {
            categoryFilters.splice(index, 1);
        } else {
            categoryFilters.push(value);
        }
        
        this.applyFilters();
        this.render();
    }

    clearAllFilters() {
        this.activeFilters = {
            budget: [],
            climate: [],
            activities: [],
            duration: []
        };
        this.searchQuery = '';
        this.applyFilters();
        this.render();
    }

    applyFilters() {
        let filtered = [...DATA.destinations];

        // Apply search filter
        if (this.searchQuery.trim()) {
            const query = this.searchQuery.toLowerCase();
            filtered = filtered.filter(dest =>
                dest.name.toLowerCase().includes(query) ||
                dest.country.toLowerCase().includes(query) ||
                dest.description.toLowerCase().includes(query)
            );
        }

        // Apply category filters
        Object.entries(this.activeFilters).forEach(([category, values]) => {
            if (values.length > 0) {
                filtered = filtered.filter(dest => {
                    switch (category) {
                        case 'budget':
                            return values.includes(dest.budget);
                        case 'climate':
                            return values.includes(dest.climate);
                        case 'activities':
                            return values.some(activity =>
                                dest.activities.some(destActivity =>
                                    destActivity.toLowerCase().includes(activity.toLowerCase()) ||
                                    activity.toLowerCase().includes(destActivity.toLowerCase())
                                )
                            );
                        case 'duration':
                            return values.includes(dest.duration);
                        default:
                            return true;
                    }
                });
            }
        });

        this.filteredDestinations = filtered;
        this.updateDestinationsDisplay();
    }

    updateDestinationsDisplay() {
        const grid = document.querySelector('.destinations-grid');
        const noResults = document.querySelector('.no-results');
        const meta = document.querySelector('.destinations-meta span');
        
        if (grid) {
            grid.innerHTML = this.renderDestinationsGrid();
        }
        
        if (meta) {
            meta.textContent = `${this.filteredDestinations.length} destinations`;
        }

        // Update no results display
        const mainContent = document.querySelector('.destinations-main');
        if (mainContent) {
            const existingNoResults = mainContent.querySelector('.no-results');
            if (existingNoResults) {
                existingNoResults.remove();
            }
            
            if (this.filteredDestinations.length === 0) {
                mainContent.insertAdjacentHTML('beforeend', this.renderNoResults());
            }
        }

        // Reinitialize icons
        if (window.lucide) {
            lucide.createIcons();
        }
    }

    updateSearchInputs() {
        const heroSearch = document.getElementById('hero-search');
        const desktopSearch = document.getElementById('desktop-search');
        const mobileSearch = document.getElementById('mobile-search');

        [heroSearch, desktopSearch, mobileSearch].forEach(input => {
            if (input && input.value !== this.searchQuery) {
                input.value = this.searchQuery;
            }
        });
    }

    toggleLike(destinationId) {
        const index = this.likedDestinations.indexOf(destinationId);
        
        if (index > -1) {
            this.likedDestinations.splice(index, 1);
        } else {
            this.likedDestinations.push(destinationId);
        }
        
        Storage.set('likedDestinations', this.likedDestinations);
        
        // Update heart icon
        const likeBtn = document.querySelector(`[data-destination-id="${destinationId}"].like-btn`);
        if (likeBtn) {
            const isLiked = this.likedDestinations.includes(destinationId);
            likeBtn.classList.toggle('liked', isLiked);
            
            const heartIcon = likeBtn.querySelector('[data-lucide="heart"]');
            if (heartIcon) {
                heartIcon.classList.toggle('fill-current', isLiked);
            }
        }
        
        Utils.showToast(
            index > -1 ? 'Removed from favorites' : 'Added to favorites',
            'success'
        );
    }

    shareDestination(destinationId) {
        const destination = DATA.destinations.find(d => d.id === destinationId);
        if (destination) {
            const text = `Check out ${destination.name}, ${destination.country}! ${destination.description}`;
            Utils.copyToClipboard(text);
        }
    }

    openDestinationModal(destinationId) {
        const destination = DATA.destinations.find(d => d.id === destinationId);
        if (destination) {
            this.selectedDestination = destination;
            window.modalsInstance?.showDestinationModal(destination);
        }
    }

    getActiveFilterCount() {
        return Object.values(this.activeFilters).reduce((total, filters) => total + filters.length, 0);
    }
}

// Initialize home when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.homeInstance = new Home();
});