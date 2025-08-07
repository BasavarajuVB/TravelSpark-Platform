// Travel Journal Component
class TravelJournal {
    constructor() {
        this.entries = Storage.get('journalEntries') || [...DATA.journalEntries];
        this.selectedImage = null;
        this.init();
    }

    init() {
        this.render();
        this.bindEvents();
    }

    render() {
        const journalElement = document.getElementById('journal');
        journalElement.innerHTML = `
            <div class="journal-container">
                ${this.renderHeader()}
                ${this.renderStats()}
                ${this.renderEntries()}
                ${this.renderImageGallery()}
            </div>
        `;

        // Initialize Lucide icons
        if (window.lucide) {
            lucide.createIcons();
        }
    }

    renderHeader() {
        return `
            <div class="journal-header">
                <div class="journal-title-section">
                    <h1>Travel Journal</h1>
                    <p class="journal-subtitle">Capture and share your travel memories</p>
                </div>
                <button class="new-entry-btn" id="new-entry-btn">
                    <i data-lucide="plus" class="w-4 h-4"></i>
                    <span>New Entry</span>
                </button>
            </div>
        `;
    }

    renderStats() {
        const totalEntries = this.entries.length;
        const countries = [...new Set(this.entries.map(entry => {
            // Extract country from location (assuming format "City, Country")
            const parts = entry.location.split(',');
            return parts.length > 1 ? parts[parts.length - 1].trim() : entry.location;
        }))].length;
        const totalLikes = this.entries.reduce((sum, entry) => sum + entry.likes, 0);

        return `
            <div class="journal-stats">
                <div class="stat-card">
                    <div class="stat-value blue">${totalEntries}</div>
                    <div class="stat-label">Journal Entries</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value green">${countries}</div>
                    <div class="stat-label">Countries Visited</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value orange">${totalLikes}</div>
                    <div class="stat-label">Total Likes</div>
                </div>
            </div>
        `;
    }

    renderEntries() {
        if (this.entries.length === 0) {
            return this.renderEmptyState();
        }

        return `
            <div class="journal-entries">
                ${this.entries.map(entry => this.renderEntry(entry)).join('')}
            </div>
        `;
    }

    renderEntry(entry) {
        const formattedDate = Utils.formatDate(entry.date);
        const imageClass = entry.images.length === 1 ? 'single' : 
                          entry.images.length === 2 ? 'double' : 'multiple';

        return `
            <article class="journal-entry" data-entry-id="${entry.id}">
                <div class="entry-content">
                    <div class="entry-header">
                        <div>
                            <h2 class="entry-title">${entry.title}</h2>
                            <div class="entry-meta">
                                <div class="entry-meta-item">
                                    <i data-lucide="map-pin" class="w-4 h-4"></i>
                                    <span>${entry.location}</span>
                                </div>
                                <div class="entry-meta-item">
                                    <i data-lucide="calendar" class="w-4 h-4"></i>
                                    <span>${formattedDate}</span>
                                </div>
                                <div class="entry-meta-item">
                                    <span>${entry.mood}</span>
                                    <span>${entry.weather}</span>
                                </div>
                            </div>
                        </div>
                        <div class="entry-actions">
                            <button class="entry-action-btn edit-entry-btn" data-entry-id="${entry.id}">
                                <i data-lucide="edit-3" class="w-4 h-4"></i>
                            </button>
                            <button class="entry-action-btn share-entry-btn" data-entry-id="${entry.id}">
                                <i data-lucide="share-2" class="w-4 h-4"></i>
                            </button>
                        </div>
                    </div>

                    ${entry.images.length > 0 ? `
                        <div class="entry-images ${imageClass}">
                            ${entry.images.map((image, index) => `
                                <img
                                    src="${image}"
                                    alt="${entry.title} - ${index + 1}"
                                    class="entry-image"
                                    data-entry-id="${entry.id}"
                                    data-image-index="${index}"
                                />
                            `).join('')}
                        </div>
                    ` : ''}

                    <p class="entry-text">${entry.content}</p>

                    ${entry.tags.length > 0 ? `
                        <div class="entry-tags">
                            ${entry.tags.map(tag => `
                                <span class="entry-tag">#${tag}</span>
                            `).join('')}
                        </div>
                    ` : ''}

                    <div class="entry-footer">
                        <button class="entry-likes ${entry.isLiked ? 'liked' : ''}" data-entry-id="${entry.id}">
                            <i data-lucide="heart" class="w-4 h-4 ${entry.isLiked ? 'fill-current' : ''}"></i>
                            <span>${entry.likes} likes</span>
                        </button>
                        <div class="entry-visibility">
                            <span class="visibility-badge ${entry.isPublic ? 'public' : 'private'}">
                                ${entry.isPublic ? 'Public' : 'Private'}
                            </span>
                        </div>
                    </div>
                </div>
            </article>
        `;
    }

    renderEmptyState() {
        return `
            <div class="journal-empty">
                <i data-lucide="book-open" class="journal-empty-icon w-16 h-16"></i>
                <h2 class="journal-empty-title">No journal entries yet</h2>
                <p class="journal-empty-text">Start documenting your travel adventures!</p>
                <button class="journal-empty-btn" id="empty-new-entry-btn">
                    Create Your First Entry
                </button>
            </div>
        `;
    }

    renderImageGallery() {
        if (!this.selectedImage) return '';

        return `
            <div class="image-gallery-modal" id="image-gallery">
                <div class="gallery-content">
                    <button class="gallery-close" id="gallery-close">
                        <i data-lucide="x" class="w-5 h-5"></i>
                    </button>
                    <img
                        src="${this.selectedImage.src}"
                        alt="${this.selectedImage.alt}"
                        class="gallery-image"
                    />
                </div>
            </div>
        `;
    }

    bindEvents() {
        const journalElement = document.getElementById('journal');

        journalElement.addEventListener('click', (e) => {
            // New entry buttons
            if (e.target.closest('#new-entry-btn') || e.target.closest('#empty-new-entry-btn')) {
                this.showNewEntryModal();
            }

            // Edit entry button
            if (e.target.closest('.edit-entry-btn')) {
                const entryId = e.target.closest('.edit-entry-btn').dataset.entryId;
                this.editEntry(entryId);
            }

            // Share entry button
            if (e.target.closest('.share-entry-btn')) {
                const entryId = e.target.closest('.share-entry-btn').dataset.entryId;
                this.shareEntry(entryId);
            }

            // Like entry button
            if (e.target.closest('.entry-likes')) {
                const entryId = e.target.closest('.entry-likes').dataset.entryId;
                this.toggleLike(entryId);
            }

            // Image click - open gallery
            if (e.target.closest('.entry-image')) {
                const img = e.target.closest('.entry-image');
                const entryId = img.dataset.entryId;
                const imageIndex = parseInt(img.dataset.imageIndex);
                this.openImageGallery(entryId, imageIndex);
            }

            // Close gallery
            if (e.target.closest('#gallery-close') || e.target.closest('#image-gallery')) {
                if (e.target === e.target.closest('#image-gallery') || e.target.closest('#gallery-close')) {
                    this.closeImageGallery();
                }
            }
        });

        // Keyboard events
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.selectedImage) {
                this.closeImageGallery();
            }
        });
    }

    showNewEntryModal() {
        if (window.modalsInstance) {
            window.modalsInstance.showNewEntryModal((entryData) => {
                this.addEntry(entryData);
            });
        }
    }

    addEntry(entryData) {
        this.entries.unshift(entryData); // Add to beginning
        this.saveEntries();
        this.render();
    }

    editEntry(entryId) {
        const entry = this.entries.find(e => e.id === entryId);
        if (entry) {
            Utils.showToast('Edit entry feature coming soon!', 'info');
        }
    }

    shareEntry(entryId) {
        const entry = this.entries.find(e => e.id === entryId);
        if (entry) {
            const shareText = `Check out my travel journal entry: "${entry.title}" from ${entry.location}!\n\n${entry.content.substring(0, 150)}${entry.content.length > 150 ? '...' : ''}`;
            Utils.copyToClipboard(shareText);
        }
    }

    toggleLike(entryId) {
        const entry = this.entries.find(e => e.id === entryId);
        if (entry) {
            if (entry.isLiked) {
                entry.likes = Math.max(0, entry.likes - 1);
                entry.isLiked = false;
            } else {
                entry.likes += 1;
                entry.isLiked = true;
            }
            
            this.saveEntries();
            this.updateEntryLikes(entryId, entry);
        }
    }

    updateEntryLikes(entryId, entry) {
        const entryElement = document.querySelector(`[data-entry-id="${entryId}"]`);
        if (entryElement) {
            const likesBtn = entryElement.querySelector('.entry-likes');
            if (likesBtn) {
                likesBtn.classList.toggle('liked', entry.isLiked);
                
                const heartIcon = likesBtn.querySelector('[data-lucide="heart"]');
                if (heartIcon) {
                    heartIcon.classList.toggle('fill-current', entry.isLiked);
                }
                
                const likesText = likesBtn.querySelector('span');
                if (likesText) {
                    likesText.textContent = `${entry.likes} likes`;
                }
            }
        }
        
        // Update stats
        this.updateStats();
    }

    updateStats() {
        const totalLikes = this.entries.reduce((sum, entry) => sum + entry.likes, 0);
        const likesStatElement = document.querySelector('.stat-value.orange');
        if (likesStatElement) {
            likesStatElement.textContent = totalLikes;
        }
    }

    openImageGallery(entryId, imageIndex) {
        const entry = this.entries.find(e => e.id === entryId);
        if (entry && entry.images[imageIndex]) {
            this.selectedImage = {
                src: entry.images[imageIndex],
                alt: `${entry.title} - Image ${imageIndex + 1}`
            };
            this.render();
        }
    }

    closeImageGallery() {
        this.selectedImage = null;
        // Remove gallery from DOM
        const gallery = document.getElementById('image-gallery');
        if (gallery) {
            gallery.remove();
        }
    }

    saveEntries() {
        Storage.set('journalEntries', this.entries);
    }

    getEntries() {
        return this.entries;
    }

    getEntryById(id) {
        return this.entries.find(entry => entry.id === id);
    }

    deleteEntry(entryId) {
        const index = this.entries.findIndex(e => e.id === entryId);
        if (index > -1) {
            this.entries.splice(index, 1);
            this.saveEntries();
            this.render();
            Utils.showToast('Journal entry deleted', 'success');
        }
    }

    updateEntry(entryId, updatedData) {
        const entry = this.entries.find(e => e.id === entryId);
        if (entry) {
            Object.assign(entry, updatedData);
            this.saveEntries();
            this.render();
            Utils.showToast('Journal entry updated', 'success');
        }
    }

    searchEntries(query) {
        if (!query.trim()) return this.entries;
        
        const searchTerm = query.toLowerCase();
        return this.entries.filter(entry => 
            entry.title.toLowerCase().includes(searchTerm) ||
            entry.content.toLowerCase().includes(searchTerm) ||
            entry.location.toLowerCase().includes(searchTerm) ||
            entry.tags.some(tag => tag.toLowerCase().includes(searchTerm))
        );
    }

    getEntriesByLocation(location) {
        return this.entries.filter(entry => 
            entry.location.toLowerCase().includes(location.toLowerCase())
        );
    }

    getEntriesByDateRange(startDate, endDate) {
        const start = new Date(startDate);
        const end = new Date(endDate);
        
        return this.entries.filter(entry => {
            const entryDate = new Date(entry.date);
            return entryDate >= start && entryDate <= end;
        });
    }
}

// Initialize journal when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.journalInstance = new TravelJournal();
});