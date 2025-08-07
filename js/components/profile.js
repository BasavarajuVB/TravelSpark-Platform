// User Profile Component
class UserProfile {
    constructor() {
        this.activeTab = 'overview';
        this.profileData = Storage.get('userProfile') || { ...DATA.userProfile };
        this.achievements = [...DATA.achievements];
        this.travelStats = { ...DATA.travelStats };
        this.recentTrips = [...DATA.recentTrips];
        this.init();
    }

    init() {
        this.render();
        this.bindEvents();
    }

    render() {
        const profileElement = document.getElementById('profile');
        profileElement.innerHTML = `
            <div class="profile-container">
                ${this.renderProfileHeader()}
                ${this.renderTabs()}
                ${this.renderTabContent()}
            </div>
        `;

        // Initialize Lucide icons
        if (window.lucide) {
            lucide.createIcons();
        }
    }

    renderProfileHeader() {
        const currentUser = window.Auth?.getCurrentUser();
        const userName = currentUser ? (currentUser.displayName || currentUser.email || 'Anonymous User') : 'Guest User';
        const userAvatar = this.profileData.avatar || null;
        
        return `
            <div class="profile-header">
                <div class="profile-header-content">
                    <div class="profile-avatar-container">
                        ${userAvatar ? 
                            `<img src="${userAvatar}" alt="Profile" class="profile-avatar-image" />` : 
                            '<div class="profile-avatar">👤</div>'
                        }
                        <button class="profile-avatar-upload" onclick="document.getElementById('avatar-upload').click()">
                            <i data-lucide="camera" class="w-4 h-4"></i>
                        </button>
                        <input type="file" id="avatar-upload" accept="image/*" style="display: none;" />
                    </div>
                    <div class="profile-info">
                        <h1 class="profile-name">${userName}</h1>
                        <p class="profile-bio">${this.profileData.bio}</p>
                        <div class="profile-meta">
                            <div class="profile-meta-item">
                                <i data-lucide="map-pin" class="w-4 h-4"></i>
                                <span>${this.profileData.location}</span>
                            </div>
                            <div class="profile-meta-item">
                                <i data-lucide="calendar" class="w-4 h-4"></i>
                                <span>Member since ${this.profileData.memberSince}</span>
                            </div>
                            <div class="profile-meta-item">
                                <i data-lucide="globe" class="w-4 h-4"></i>
                                <span>${this.travelStats.countriesVisited} countries visited</span>
                            </div>
                        </div>
                    </div>
                    <button class="profile-edit-btn" id="edit-profile-btn">
                        Edit Profile
                    </button>
                </div>
            </div>
        `;
    }

    renderTabs() {
        const tabs = [
            { id: 'overview', label: 'Overview', icon: 'users' },
            { id: 'travel-stats', label: 'Travel Stats', icon: 'map-pin' },
            { id: 'preferences', label: 'Preferences', icon: 'settings' }
        ];

        return `
            <div class="profile-tabs">
                <nav class="profile-nav">
                    ${tabs.map(tab => `
                        <button 
                            class="profile-tab ${this.activeTab === tab.id ? 'active' : ''}" 
                            data-tab="${tab.id}"
                        >
                            <i data-lucide="${tab.icon}" class="profile-tab-icon"></i>
                            <span>${tab.label}</span>
                        </button>
                    `).join('')}
                </nav>
            </div>
        `;
    }

    renderTabContent() {
        return `
            <div class="profile-tab-content ${this.activeTab === 'overview' ? 'active' : ''}" data-tab-content="overview">
                ${this.renderOverviewTab()}
            </div>
            <div class="profile-tab-content ${this.activeTab === 'travel-stats' ? 'active' : ''}" data-tab-content="travel-stats">
                ${this.renderTravelStatsTab()}
            </div>
            <div class="profile-tab-content ${this.activeTab === 'preferences' ? 'active' : ''}" data-tab-content="preferences">
                ${this.renderPreferencesTab()}
            </div>
        `;
    }

    renderOverviewTab() {
        return `
            <!-- Quick Stats -->
            <div class="profile-stats">
                <div class="profile-stat-card">
                    <div class="profile-stat-value blue">${this.travelStats.totalTrips}</div>
                    <div class="profile-stat-label">Total Trips</div>
                </div>
                <div class="profile-stat-card">
                    <div class="profile-stat-value green">${this.travelStats.countriesVisited}</div>
                    <div class="profile-stat-label">Countries</div>
                </div>
                <div class="profile-stat-card">
                    <div class="profile-stat-value orange">${this.travelStats.totalPhotos}</div>
                    <div class="profile-stat-label">Photos</div>
                </div>
                <div class="profile-stat-card">
                    <div class="profile-stat-value purple">${this.travelStats.journalEntries}</div>
                    <div class="profile-stat-label">Journal Entries</div>
                </div>
            </div>

            <!-- Recent Trips -->
            <div class="recent-trips-section">
                <h2 class="recent-trips-title">Recent Trips</h2>
                <div class="recent-trips-grid">
                    ${this.recentTrips.map(trip => `
                        <div class="recent-trip-card" data-trip-id="${trip.id}">
                            <div class="recent-trip-image">
                                <img src="${trip.image}" alt="${trip.destination}" class="recent-trip-img" />
                                <div class="recent-trip-overlay"></div>
                                <div class="recent-trip-info">
                                    <div class="recent-trip-name">${trip.destination}</div>
                                    <div class="recent-trip-meta">${trip.date} • ${trip.duration}</div>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>

            <!-- Achievements -->
            <div class="achievements-section">
                <h2 class="achievements-title">Achievements</h2>
                <div class="achievements-grid">
                    ${this.achievements.map(achievement => `
                        <div class="achievement-card ${achievement.earned ? 'earned' : 'unearned'}">
                            <div class="achievement-content">
                                <div class="achievement-icon">${achievement.icon}</div>
                                <div class="achievement-info">
                                    <h3>${achievement.title}</h3>
                                    <p>${achievement.description}</p>
                                </div>
                            </div>
                            ${achievement.earned ? `
                                <div class="achievement-badge">
                                    <span class="earned-badge">Earned</span>
                                </div>
                            ` : ''}
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    renderTravelStatsTab() {
        return `
            <!-- Detailed Stats -->
            <div class="stats-grid">
                <div class="detailed-stat-card">
                    <div class="detailed-stat-header">
                        <div class="detailed-stat-icon blue">
                            <i data-lucide="map-pin" class="w-5 h-5"></i>
                        </div>
                        <h3 class="detailed-stat-title">Countries Visited</h3>
                    </div>
                    <div class="detailed-stat-value blue">${this.travelStats.countriesVisited}</div>
                    <p class="detailed-stat-subtitle">Goal: 15 countries by 2025</p>
                </div>

                <div class="detailed-stat-card">
                    <div class="detailed-stat-header">
                        <div class="detailed-stat-icon green">
                            <i data-lucide="calendar" class="w-5 h-5"></i>
                        </div>
                        <h3 class="detailed-stat-title">Days Abroad</h3>
                    </div>
                    <div class="detailed-stat-value green">${this.travelStats.daysAbroad}</div>
                    <p class="detailed-stat-subtitle">In the past 2 years</p>
                </div>

                <div class="detailed-stat-card">
                    <div class="detailed-stat-header">
                        <div class="detailed-stat-icon orange">
                            <i data-lucide="camera" class="w-5 h-5"></i>
                        </div>
                        <h3 class="detailed-stat-title">Photos Captured</h3>
                    </div>
                    <div class="detailed-stat-value orange">${this.travelStats.totalPhotos}</div>
                    <p class="detailed-stat-subtitle">Across all trips</p>
                </div>
            </div>

            <!-- Travel Timeline -->
            <div class="travel-timeline">
                <h2 class="timeline-title">Travel Timeline</h2>
                <div class="timeline-items">
                    ${[
                        { year: '2024', trips: ['Greece', 'Thailand', 'Japan'], count: 3 },
                        { year: '2023', trips: ['France', 'Italy', 'Spain', 'Portugal'], count: 4 },
                        { year: '2022', trips: ['Morocco', 'Egypt', 'Turkey'], count: 3 }
                    ].map(yearData => `
                        <div class="timeline-item">
                            <div class="timeline-year">${yearData.year}</div>
                            <div class="timeline-content">
                                <div class="timeline-trips">
                                    ${yearData.trips.map(trip => `
                                        <span class="timeline-trip">${trip}</span>
                                    `).join('')}
                                </div>
                            </div>
                            <div class="timeline-count">${yearData.count} trips</div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    renderPreferencesTab() {
        const interests = [
            'Adventure Sports', 'Cultural Sites', 'Food & Cuisine', 'Photography',
            'Museums', 'Beach & Water', 'Mountains & Hiking', 'City Exploration',
            'Wildlife', 'Architecture', 'Festivals', 'Shopping',
            'Nightlife', 'Wellness & Spa', 'Local Markets', 'History'
        ];

        const notifications = [
            { label: 'New destination recommendations', checked: true },
            { label: 'Travel deals and promotions', checked: true },
            { label: 'Trip planning reminders', checked: false },
            { label: 'Community activity updates', checked: true },
            { label: 'Weather alerts for planned trips', checked: true }
        ];

        return `
            <!-- Travel Preferences -->
            <div class="preferences-section">
                <h2 class="preferences-title">Travel Preferences</h2>
                <div class="preferences-grid">
                    <div class="preference-field">
                        <label class="preference-label">Preferred Travel Style</label>
                        <select class="preference-select" name="travelStyle">
                            <option value="Adventure & Exploration" ${this.profileData.travelStyle === 'Adventure & Exploration' ? 'selected' : ''}>Adventure & Exploration</option>
                            <option value="Cultural Immersion" ${this.profileData.travelStyle === 'Cultural Immersion' ? 'selected' : ''}>Cultural Immersion</option>
                            <option value="Relaxation & Wellness" ${this.profileData.travelStyle === 'Relaxation & Wellness' ? 'selected' : ''}>Relaxation & Wellness</option>
                            <option value="Luxury Experience" ${this.profileData.travelStyle === 'Luxury Experience' ? 'selected' : ''}>Luxury Experience</option>
                        </select>
                    </div>
                    <div class="preference-field">
                        <label class="preference-label">Budget Range (per day)</label>
                        <select class="preference-select" name="budgetRange">
                            <option value="$50-100" ${this.profileData.budgetRange === '$50-100' ? 'selected' : ''}>$50-100</option>
                            <option value="$100-200" ${this.profileData.budgetRange === '$100-200' ? 'selected' : ''}>$100-200</option>
                            <option value="$200-400" ${this.profileData.budgetRange === '$200-400' ? 'selected' : ''}>$200-400</option>
                            <option value="$400+" ${this.profileData.budgetRange === '$400+' ? 'selected' : ''}>$400+</option>
                        </select>
                    </div>
                    <div class="preference-field">
                        <label class="preference-label">Preferred Climate</label>
                        <select class="preference-select" name="preferredClimate">
                            <option value="Tropical" ${this.profileData.preferredClimate === 'Tropical' ? 'selected' : ''}>Tropical</option>
                            <option value="Temperate" ${this.profileData.preferredClimate === 'Temperate' ? 'selected' : ''}>Temperate</option>
                            <option value="Mediterranean" ${this.profileData.preferredClimate === 'Mediterranean' ? 'selected' : ''}>Mediterranean</option>
                            <option value="Any" ${this.profileData.preferredClimate === 'Any' ? 'selected' : ''}>Any</option>
                        </select>
                    </div>
                    <div class="preference-field">
                        <label class="preference-label">Trip Duration</label>
                        <select class="preference-select" name="tripDuration">
                            <option value="Weekend (2-3 days)" ${this.profileData.tripDuration === 'Weekend (2-3 days)' ? 'selected' : ''}>Weekend (2-3 days)</option>
                            <option value="Short trip (4-7 days)" ${this.profileData.tripDuration === 'Short trip (4-7 days)' ? 'selected' : ''}>Short trip (4-7 days)</option>
                            <option value="Long trip (1-2 weeks)" ${this.profileData.tripDuration === 'Long trip (1-2 weeks)' ? 'selected' : ''}>Long trip (1-2 weeks)</option>
                            <option value="Extended travel (1+ month)" ${this.profileData.tripDuration === 'Extended travel (1+ month)' ? 'selected' : ''}>Extended travel (1+ month)</option>
                        </select>
                    </div>
                </div>
            </div>

            <!-- Interests & Activities -->
            <div class="interests-section">
                <h2 class="preferences-title">Interests & Activities</h2>
                <div class="interests-grid">
                    ${interests.map(interest => `
                        <label class="interest-item">
                            <input 
                                type="checkbox" 
                                class="interest-checkbox"
                                value="${interest}"
                                ${['Adventure Sports', 'Cultural Sites', 'Food & Cuisine', 'Photography'].includes(interest) ? 'checked' : ''}
                            />
                            <span class="interest-label">${interest}</span>
                        </label>
                    `).join('')}
                </div>
            </div>

            <!-- Notification Settings -->
            <div class="notifications-section">
                <h2 class="preferences-title">Notification Preferences</h2>
                <div class="notification-items">
                    ${notifications.map(notification => `
                        <label class="notification-item">
                            <span class="notification-label">${notification.label}</span>
                            <input 
                                type="checkbox" 
                                class="notification-toggle"
                                ${notification.checked ? 'checked' : ''}
                            />
                        </label>
                    `).join('')}
                </div>
            </div>

            <!-- Save Button -->
            <div class="save-preferences-btn">
                <button class="save-btn" id="save-preferences">
                    Save Preferences
                </button>
            </div>
        `;
    }

    bindEvents() {
        const profileElement = document.getElementById('profile');

        profileElement.addEventListener('click', (e) => {
            // Tab navigation
            if (e.target.closest('.profile-tab')) {
                const tabId = e.target.closest('.profile-tab').dataset.tab;
                this.setActiveTab(tabId);
            }

            // Edit profile button
            if (e.target.closest('#edit-profile-btn')) {
                this.showEditProfileModal();
            }

            // Recent trip card click
            if (e.target.closest('.recent-trip-card')) {
                const tripId = e.target.closest('.recent-trip-card').dataset.tripId;
                this.viewTripDetails(tripId);
            }

            // Save preferences button
            if (e.target.closest('#save-preferences')) {
                this.savePreferences();
            }
        });

        // Avatar upload
        profileElement.addEventListener('change', (e) => {
            if (e.target.id === 'avatar-upload') {
                this.handleAvatarUpload(e.target.files[0]);
            }
            
            if (e.target.closest('.preferences-section') || 
                e.target.closest('.interests-section') || 
                e.target.closest('.notifications-section')) {
                // Mark as changed (could show unsaved changes indicator)
                this.markAsChanged();
            }
        });
    }

    setActiveTab(tabId) {
        this.activeTab = tabId;
        
        // Update tab buttons
        const tabs = document.querySelectorAll('.profile-tab');
        tabs.forEach(tab => {
            tab.classList.toggle('active', tab.dataset.tab === tabId);
        });

        // Update tab content
        const contents = document.querySelectorAll('.profile-tab-content');
        contents.forEach(content => {
            content.classList.toggle('active', content.dataset.tabContent === tabId);
        });

        // Re-initialize icons for the new content
        if (window.lucide) {
            lucide.createIcons();
        }
    }

    showEditProfileModal() {
        if (window.modalsInstance) {
            window.modalsInstance.showEditProfileModal(
                this.profileData, 
                (updatedProfile) => {
                    this.updateProfile(updatedProfile);
                }
            );
        }
    }

    updateProfile(updatedProfile) {
        this.profileData = { ...this.profileData, ...updatedProfile };
        Storage.set('userProfile', this.profileData);
        this.render();
    }

    viewTripDetails(tripId) {
        const trip = this.recentTrips.find(t => t.id == tripId);
        if (trip) {
            Utils.showToast(`Viewing details for ${trip.destination}`, 'info');
            // Could navigate to trip details or show modal
        }
    }

    savePreferences() {
        const preferencesSection = document.querySelector('.preferences-section');
        const interestsSection = document.querySelector('.interests-section');
        const notificationsSection = document.querySelector('.notifications-section');

        // Collect preference data
        const preferences = {};
        
        if (preferencesSection) {
            const selects = preferencesSection.querySelectorAll('select');
            selects.forEach(select => {
                preferences[select.name] = select.value;
            });
        }

        // Collect interests
        if (interestsSection) {
            const checkedInterests = [];
            const checkboxes = interestsSection.querySelectorAll('input[type="checkbox"]:checked');
            checkboxes.forEach(cb => {
                checkedInterests.push(cb.value);
            });
            preferences.interests = checkedInterests;
        }

        // Collect notification settings
        if (notificationsSection) {
            const notifications = {};
            const toggles = notificationsSection.querySelectorAll('.notification-toggle');
            toggles.forEach((toggle, index) => {
                const label = toggle.parentElement.querySelector('.notification-label').textContent;
                notifications[label] = toggle.checked;
            });
            preferences.notifications = notifications;
        }

        // Update profile data
        this.profileData = { ...this.profileData, ...preferences };
        Storage.set('userProfile', this.profileData);

        Utils.showToast('Preferences saved successfully!', 'success');
        this.markAsSaved();
    }

    markAsChanged() {
        const saveBtn = document.getElementById('save-preferences');
        if (saveBtn) {
            saveBtn.textContent = 'Save Changes*';
            saveBtn.style.background = '#ea580c';
        }
    }

    markAsSaved() {
        const saveBtn = document.getElementById('save-preferences');
        if (saveBtn) {
            saveBtn.textContent = 'Save Preferences';
            saveBtn.style.background = '#2563eb';
        }
    }

    // Public methods for other components
    getProfileData() {
        return this.profileData;
    }

    getTravelStats() {
        return this.travelStats;
    }

    updateTravelStats(newStats) {
        this.travelStats = { ...this.travelStats, ...newStats };
        Storage.set('travelStats', this.travelStats);
        
        // Update display if profile is active
        if (window.headerInstance?.getActiveSection() === 'profile') {
            this.render();
        }
    }

    addRecentTrip(trip) {
        this.recentTrips.unshift(trip);
        if (this.recentTrips.length > 6) {
            this.recentTrips = this.recentTrips.slice(0, 6);
        }
        Storage.set('recentTrips', this.recentTrips);
    }

    earnAchievement(achievementId) {
        const achievement = this.achievements.find(a => a.id === achievementId);
        if (achievement && !achievement.earned) {
            achievement.earned = true;
            Storage.set('achievements', this.achievements);
            Utils.showToast(`Achievement earned: ${achievement.title}!`, 'success');
            
            // Update display if profile is active
            if (window.headerInstance?.getActiveSection() === 'profile') {
                this.render();
            }
        }
    }

    handleAvatarUpload(file) {
        if (!file) return;
        
        // Validate file type
        if (!file.type.startsWith('image/')) {
            Utils.showToast('Please select an image file.', 'error');
            return;
        }
        
        // Validate file size (5MB max)
        if (file.size > 5 * 1024 * 1024) {
            Utils.showToast('Image size must be less than 5MB.', 'error');
            return;
        }
        
        // Create FileReader to convert to base64
        const reader = new FileReader();
        reader.onload = (e) => {
            // Store the image as base64 in profile data
            this.profileData.avatar = e.target.result;
            Storage.set('userProfile', this.profileData);
            
            // Re-render to show new avatar
            this.render();
            Utils.showToast('Profile picture updated successfully!', 'success');
        };
        reader.readAsDataURL(file);
    }
}

// Initialize profile when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.profileInstance = new UserProfile();
});