// Modals Component
class Modals {
    constructor() {
        this.container = document.getElementById('modals-container');
        this.init();
    }

    init() {
        this.bindEvents();
    }

    bindEvents() {
        // Close modal on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeModal();
            }
        });
    }

    showDestinationModal(destination) {
        const modal = this.createModal(this.renderDestinationModal(destination));
        this.container.appendChild(modal);
        
        // Bind close events
        this.bindCloseEvents(modal);
        
        // Bind action events
        this.bindDestinationModalEvents(modal, destination);
        
        // Initialize icons
        if (window.lucide) {
            lucide.createIcons();
        }
    }

    renderDestinationModal(destination) {
        return `
            <div class="destination-modal modal-content">
                <div class="relative">
                    <img
                        src="${destination.image}"
                        alt="${destination.name}"
                        class="destination-modal-image"
                    />
                    <button class="modal-close">
                        <i data-lucide="x" class="w-5 h-5"></i>
                    </button>
                </div>
                <div class="destination-modal-content">
                    <div class="destination-modal-header">
                        <div>
                            <h3 class="destination-modal-title">${destination.name}</h3>
                            <div class="destination-modal-location">
                                <i data-lucide="map-pin" class="w-4 h-4"></i>
                                <span>${destination.country}</span>
                            </div>
                        </div>
                        <div class="destination-modal-rating">
                            <i data-lucide="star" class="w-5 h-5 text-yellow-400 fill-current"></i>
                            <span class="font-semibold">${destination.rating}</span>
                        </div>
                    </div>
                    <p class="destination-modal-description">${destination.description}</p>
                    <div class="destination-modal-grid">
                        <div class="destination-modal-info-item">
                            <h4>Best Time to Visit</h4>
                            <p>${destination.bestTime}</p>
                        </div>
                        <div class="destination-modal-info-item">
                            <h4>Budget Range</h4>
                            <p>${destination.priceRange}</p>
                        </div>
                    </div>
                    <div class="destination-modal-highlights">
                        <h4>Highlights</h4>
                        <div class="destination-modal-tags">
                            ${destination.highlights.map(highlight => `
                                <span class="destination-modal-tag">${highlight}</span>
                            `).join('')}
                        </div>
                    </div>
                    <div class="destination-modal-actions">
                        <button class="destination-modal-btn destination-modal-btn-primary" data-action="add-to-trip">
                            Add to Trip
                        </button>
                        <button class="destination-modal-btn destination-modal-btn-secondary" data-action="learn-more">
                            Learn More
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    bindDestinationModalEvents(modal, destination) {
        modal.addEventListener('click', (e) => {
            const action = e.target.dataset.action;
            
            if (action === 'add-to-trip') {
                this.addToTrip(destination);
                this.closeModal();
            } else if (action === 'learn-more') {
                this.learnMore(destination);
            }
        });
    }

    showEditProfileModal(currentProfile, onSave) {
        const modal = this.createModal(this.renderEditProfileModal(currentProfile));
        this.container.appendChild(modal);
        
        // Bind close events
        this.bindCloseEvents(modal);
        
        // Bind form events
        this.bindEditProfileEvents(modal, currentProfile, onSave);
        
        // Initialize icons
        if (window.lucide) {
            lucide.createIcons();
        }
    }

    renderEditProfileModal(profile) {
        return `
            <div class="edit-profile-modal modal-content">
                <div class="edit-profile-header">
                    <div class="flex items-center justify-between">
                        <h2 class="edit-profile-title">Edit Profile</h2>
                        <button class="modal-close">
                            <i data-lucide="x" class="w-5 h-5"></i>
                        </button>
                    </div>
                </div>
                
                <div class="edit-profile-content">
                    <form id="edit-profile-form">
                        <!-- Avatar Section -->
                        <div class="edit-profile-avatar">
                            <div class="edit-profile-avatar-img">👤</div>
                            <div>
                                <button type="button" class="edit-profile-avatar-btn">
                                    <i data-lucide="camera" class="w-4 h-4"></i>
                                    <span>Change Photo</span>
                                </button>
                                <p class="text-sm text-gray-500 mt-1">JPG, PNG or GIF. Max size 5MB.</p>
                            </div>
                        </div>

                        <!-- Basic Information -->
                        <div class="edit-profile-grid">
                            <div class="edit-profile-field">
                                <label class="edit-profile-label">Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value="${profile.name}"
                                    class="edit-profile-input"
                                    placeholder="Enter your full name"
                                    required
                                />
                            </div>
                            <div class="edit-profile-field">
                                <label class="edit-profile-label">Location</label>
                                <div class="edit-profile-input-icon">
                                    <i data-lucide="map-pin" class="w-4 h-4"></i>
                                    <input
                                        type="text"
                                        name="location"
                                        value="${profile.location}"
                                        class="edit-profile-input"
                                        placeholder="City, Country"
                                    />
                                </div>
                            </div>
                        </div>

                        <!-- Bio -->
                        <div class="edit-profile-field">
                            <label class="edit-profile-label">Bio</label>
                            <textarea
                                name="bio"
                                class="edit-profile-input edit-profile-textarea"
                                placeholder="Tell us about yourself and your travel passion..."
                            >${profile.bio}</textarea>
                        </div>

                        <!-- Travel Preferences -->
                        <div class="edit-profile-grid">
                            <div class="edit-profile-field">
                                <label class="edit-profile-label">Travel Style</label>
                                <select name="travelStyle" class="edit-profile-input">
                                    <option value="Adventure & Exploration" ${profile.travelStyle === 'Adventure & Exploration' ? 'selected' : ''}>Adventure & Exploration</option>
                                    <option value="Cultural Immersion" ${profile.travelStyle === 'Cultural Immersion' ? 'selected' : ''}>Cultural Immersion</option>
                                    <option value="Relaxation & Wellness" ${profile.travelStyle === 'Relaxation & Wellness' ? 'selected' : ''}>Relaxation & Wellness</option>
                                    <option value="Luxury Experience" ${profile.travelStyle === 'Luxury Experience' ? 'selected' : ''}>Luxury Experience</option>
                                    <option value="Budget Backpacking" ${profile.travelStyle === 'Budget Backpacking' ? 'selected' : ''}>Budget Backpacking</option>
                                </select>
                            </div>
                            <div class="edit-profile-field">
                                <label class="edit-profile-label">Budget Range (per day)</label>
                                <select name="budgetRange" class="edit-profile-input">
                                    <option value="$50-100" ${profile.budgetRange === '$50-100' ? 'selected' : ''}>$50-100</option>
                                    <option value="$100-200" ${profile.budgetRange === '$100-200' ? 'selected' : ''}>$100-200</option>
                                    <option value="$200-400" ${profile.budgetRange === '$200-400' ? 'selected' : ''}>$200-400</option>
                                    <option value="$400+" ${profile.budgetRange === '$400+' ? 'selected' : ''}>$400+</option>
                                </select>
                            </div>
                            <div class="edit-profile-field">
                                <label class="edit-profile-label">Preferred Climate</label>
                                <select name="preferredClimate" class="edit-profile-input">
                                    <option value="Tropical" ${profile.preferredClimate === 'Tropical' ? 'selected' : ''}>Tropical</option>
                                    <option value="Temperate" ${profile.preferredClimate === 'Temperate' ? 'selected' : ''}>Temperate</option>
                                    <option value="Mediterranean" ${profile.preferredClimate === 'Mediterranean' ? 'selected' : ''}>Mediterranean</option>
                                    <option value="Desert" ${profile.preferredClimate === 'Desert' ? 'selected' : ''}>Desert</option>
                                    <option value="Any" ${profile.preferredClimate === 'Any' ? 'selected' : ''}>Any</option>
                                </select>
                            </div>
                            <div class="edit-profile-field">
                                <label class="edit-profile-label">Preferred Trip Duration</label>
                                <select name="tripDuration" class="edit-profile-input">
                                    <option value="Weekend (2-3 days)" ${profile.tripDuration === 'Weekend (2-3 days)' ? 'selected' : ''}>Weekend (2-3 days)</option>
                                    <option value="Short trip (4-7 days)" ${profile.tripDuration === 'Short trip (4-7 days)' ? 'selected' : ''}>Short trip (4-7 days)</option>
                                    <option value="Long trip (1-2 weeks)" ${profile.tripDuration === 'Long trip (1-2 weeks)' ? 'selected' : ''}>Long trip (1-2 weeks)</option>
                                    <option value="Extended travel (1+ month)" ${profile.tripDuration === 'Extended travel (1+ month)' ? 'selected' : ''}>Extended travel (1+ month)</option>
                                </select>
                            </div>
                        </div>

                        <!-- Action Buttons -->
                        <div class="edit-profile-actions">
                            <button type="button" class="edit-profile-btn edit-profile-btn-secondary" data-action="cancel">
                                Cancel
                            </button>
                            <button type="submit" class="edit-profile-btn edit-profile-btn-primary" data-action="save">
                                <i data-lucide="save" class="w-4 h-4"></i>
                                <span>Save Changes</span>
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        `;
    }

    bindEditProfileEvents(modal, currentProfile, onSave) {
        const form = modal.querySelector('#edit-profile-form');
        
        modal.addEventListener('click', (e) => {
            if (e.target.dataset.action === 'cancel') {
                this.closeModal();
            }
        });

        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const formData = new FormData(form);
            const profileData = {};
            
            for (let [key, value] of formData.entries()) {
                profileData[key] = value;
            }
            
            // Keep unchanged fields
            const updatedProfile = { ...currentProfile, ...profileData };
            
            // Show loading state
            const submitBtn = form.querySelector('[data-action="save"]');
            const originalContent = submitBtn.innerHTML;
            submitBtn.innerHTML = '<div class="spinner"></div>';
            submitBtn.disabled = true;
            
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            onSave(updatedProfile);
            Utils.showToast('Profile updated successfully!', 'success');
            this.closeModal();
        });
    }

    showNewEntryModal(onSave) {
        const modal = this.createModal(this.renderNewEntryModal());
        this.container.appendChild(modal);
        
        // Bind close events
        this.bindCloseEvents(modal);
        
        // Bind form events
        this.bindNewEntryEvents(modal, onSave);
        
        // Initialize icons
        if (window.lucide) {
            lucide.createIcons();
        }
    }

    renderNewEntryModal() {
        return `
            <div class="new-entry-modal modal-content">
                <div class="new-entry-header">
                    <div class="flex items-center justify-between">
                        <h2 class="new-entry-title">New Journal Entry</h2>
                        <button class="modal-close">
                            <i data-lucide="x" class="w-5 h-5"></i>
                        </button>
                    </div>
                </div>
                
                <div class="new-entry-content">
                    <form id="new-entry-form">
                        <div class="new-entry-field">
                            <label class="new-entry-label">Title</label>
                            <input
                                type="text"
                                name="title"
                                class="new-entry-input"
                                placeholder="Give your entry a title..."
                                required
                                maxlength="100"
                            />
                        </div>
                        
                        <div class="new-entry-grid">
                            <div class="new-entry-field">
                                <label class="new-entry-label">Location</label>
                                <input
                                    type="text"
                                    name="location"
                                    class="new-entry-input"
                                    placeholder="Where are you?"
                                    maxlength="100"
                                />
                            </div>
                            <div class="new-entry-field">
                                <label class="new-entry-label">Date</label>
                                <input
                                    type="date"
                                    name="date"
                                    class="new-entry-input"
                                    value="${new Date().toISOString().split('T')[0]}"
                                />
                            </div>
                        </div>
                        
                        <div class="new-entry-field">
                            <label class="new-entry-label">Your Experience</label>
                            <textarea
                                name="content"
                                class="new-entry-input new-entry-textarea"
                                placeholder="Tell us about your adventure..."
                                required
                                maxlength="1000"
                            ></textarea>
                        </div>
                        
                        <div class="new-entry-field">
                            <label class="new-entry-label">Photos</label>
                            <div class="new-entry-file-upload">
                                <i data-lucide="camera" class="new-entry-file-icon w-8 h-8"></i>
                                <p class="new-entry-file-text">Click to upload photos</p>
                                <input type="file" name="photos" multiple accept="image/*" style="display: none;" />
                            </div>
                        </div>
                        
                        <div class="new-entry-actions">
                            <button type="button" class="new-entry-btn new-entry-btn-secondary" data-action="cancel">
                                Cancel
                            </button>
                            <button type="submit" class="new-entry-btn new-entry-btn-primary">
                                Save Entry
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        `;
    }

    bindNewEntryEvents(modal, onSave) {
        const form = modal.querySelector('#new-entry-form');
        const fileUpload = modal.querySelector('.new-entry-file-upload');
        const fileInput = modal.querySelector('input[type="file"]');
        
        // File upload click handler
        fileUpload.addEventListener('click', () => {
            fileInput.click();
        });
        
        // File selection handler
        fileInput.addEventListener('change', (e) => {
            const files = e.target.files;
            if (files.length > 0) {
                fileUpload.innerHTML = `
                    <i data-lucide="check-circle" class="new-entry-file-icon w-8 h-8 text-green-500"></i>
                    <p class="new-entry-file-text">${files.length} photo(s) selected</p>
                `;
                if (window.lucide) {
                    lucide.createIcons();
                }
            }
        });
        
        modal.addEventListener('click', (e) => {
            if (e.target.dataset.action === 'cancel') {
                this.closeModal();
            }
        });

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formData = new FormData(form);
            const entryData = {
                id: Utils.generateId(),
                title: formData.get('title'),
                location: formData.get('location') || 'Unknown Location',
                date: formData.get('date'),
                content: formData.get('content'),
                images: [], // In a real app, you'd process the uploaded files
                mood: '😊',
                weather: 'Unknown',
                tags: [],
                likes: 0,
                isPublic: true
            };
            
            onSave(entryData);
            Utils.showToast('Journal entry saved!', 'success');
            this.closeModal();
        });
    }

    createModal(content) {
        const modal = document.createElement('div');
        modal.className = 'modal-overlay';
        modal.innerHTML = content;
        
        // Prevent body scroll
        document.body.style.overflow = 'hidden';
        
        return modal;
    }

    bindCloseEvents(modal) {
        // Close on backdrop click
        modal.addEventListener('click', (e) => {
            if (e.target === modal || e.target.closest('.modal-close')) {
                this.closeModal();
            }
        });
    }

    closeModal() {
        const modals = this.container.querySelectorAll('.modal-overlay');
        modals.forEach(modal => {
            modal.style.opacity = '0';
            modal.style.transform = 'scale(0.95)';
            setTimeout(() => {
                if (modal.parentNode) {
                    modal.parentNode.removeChild(modal);
                }
            }, 200);
        });
        
        // Restore body scroll
        document.body.style.overflow = '';
    }

    addToTrip(destination) {
        // Get saved trips from storage
        let savedTrips = Storage.get('savedTrips') || [];
        
        // Check if already saved
        if (!savedTrips.includes(destination.id)) {
            savedTrips.push(destination.id);
            Storage.set('savedTrips', savedTrips);
            Utils.showToast(`${destination.name} added to your trip!`, 'success');
        } else {
            Utils.showToast(`${destination.name} is already in your trip`, 'info');
        }
    }

    learnMore(destination) {
        Utils.showToast('Learn more feature coming soon!', 'info');
    }
}

// Initialize modals when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.modalsInstance = new Modals();
});