// Trip Planning Component
class TripPlanning {
    constructor() {
        this.trips = Storage.get('trips') || [...DATA.trips];
        this.selectedTrip = this.trips.length > 0 ? this.trips[0] : null;
        this.init();
    }

    init() {
        this.render();
        this.bindEvents();
    }

    render() {
        const planningElement = document.getElementById('planning');
        
        if (!this.selectedTrip) {
            planningElement.innerHTML = this.renderEmptyState();
        } else {
            planningElement.innerHTML = this.renderTripPlanning();
        }

        // Initialize Lucide icons
        if (window.lucide) {
            lucide.createIcons();
        }
    }

    renderEmptyState() {
        return `
            <div class="max-w-4xl mx-auto p-6">
                <div class="empty-state">
                    <i data-lucide="calendar" class="empty-state-icon w-16 h-16"></i>
                    <h2 class="empty-state-title">No trips planned yet</h2>
                    <p class="empty-state-text">Start planning your next adventure!</p>
                    <button class="empty-state-btn" id="create-trip-btn">
                        Plan New Trip
                    </button>
                </div>
            </div>
        `;
    }

    renderTripPlanning() {
        return `
            <div class="max-w-6xl mx-auto p-6">
                ${this.renderTripHeader()}
                ${this.renderTripContent()}
            </div>
        `;
    }

    renderTripHeader() {
        return `
            <div class="planning-header">
                <div class="planning-header-content">
                    <div>
                        <h1 class="planning-title">${this.selectedTrip.name}</h1>
                        <div class="planning-meta">
                            <div class="planning-meta-item">
                                <i data-lucide="calendar" class="w-4 h-4"></i>
                                <span>${this.selectedTrip.startDate} - ${this.selectedTrip.endDate}</span>
                            </div>
                            <div class="planning-meta-item">
                                <i data-lucide="users" class="w-4 h-4"></i>
                                <span>${this.selectedTrip.travelers} travelers</span>
                            </div>
                            <div class="planning-meta-item">
                                <i data-lucide="dollar-sign" class="w-4 h-4"></i>
                                <span>Budget: $${Utils.formatNumber(this.selectedTrip.budget)}</span>
                            </div>
                        </div>
                    </div>
                    <button class="planning-edit-btn" id="edit-trip-btn">
                        Edit Trip
                    </button>
                </div>
            </div>
        `;
    }

    renderTripContent() {
        return `
            <div class="planning-content">
                <!-- Trip Destinations -->
                <div class="planning-destinations">
                    <div class="destinations-header">
                        <h2 class="destinations-title">Destinations</h2>
                        <button class="add-destination-btn" id="add-destination-btn">
                            <i data-lucide="plus" class="w-4 h-4"></i>
                            <span>Add Destination</span>
                        </button>
                    </div>

                    <div class="destinations-list">
                        ${this.selectedTrip.destinations.map((destination, index) => 
                            this.renderDestinationItem(destination, index)
                        ).join('')}
                    </div>
                </div>

                <!-- Sidebar -->
                <div class="planning-sidebar">
                    ${this.renderBudgetBreakdown()}
                    ${this.renderTripOverview()}
                    ${this.renderQuickActions()}
                </div>
            </div>
        `;
    }

    renderDestinationItem(destination, index) {
        return `
            <div class="destination-item" data-destination-id="${destination.id}">
                <div class="destination-item-header">
                    <div class="flex items-center">
                        <div class="destination-number">${index + 1}</div>
                        <div class="destination-info">
                            <h3>${destination.destination}</h3>
                            <div class="destination-meta">
                                <div class="destination-meta-item">
                                    <i data-lucide="clock" class="w-4 h-4"></i>
                                    <span>${destination.duration} days</span>
                                </div>
                                <div class="destination-meta-item">
                                    <i data-lucide="dollar-sign" class="w-4 h-4"></i>
                                    <span>$${Utils.formatNumber(destination.estimatedCost)}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <button class="remove-destination-btn" data-destination-id="${destination.id}">
                        <i data-lucide="trash-2" class="w-4 h-4"></i>
                    </button>
                </div>

                <div class="destination-activities">
                    <h4>Planned Activities</h4>
                    <div class="activity-tags">
                        ${destination.activities.map(activity => `
                            <span class="activity-tag">${activity}</span>
                        `).join('')}
                    </div>
                </div>

                <button class="destination-details-btn" data-destination-id="${destination.id}">
                    View Details & Edit
                </button>
            </div>
        `;
    }

    renderBudgetBreakdown() {
        const categories = [
            { name: 'Accommodation', percentage: 35, color: 'bg-blue-500' },
            { name: 'Transportation', percentage: 25, color: 'bg-green-500' },
            { name: 'Food & Dining', percentage: 20, color: 'bg-orange-500' },
            { name: 'Activities', percentage: 15, color: 'bg-purple-500' },
            { name: 'Miscellaneous', percentage: 5, color: 'bg-gray-500' }
        ];

        return `
            <div class="budget-breakdown">
                <h3 class="budget-title">Budget Breakdown</h3>
                <div class="budget-categories">
                    ${categories.map(category => {
                        const amount = (this.selectedTrip.totalCost * category.percentage) / 100;
                        return `
                            <div class="budget-category">
                                <div class="budget-category-info">
                                    <div class="budget-category-color ${category.color}"></div>
                                    <span class="budget-category-name">${category.name}</span>
                                </div>
                                <div class="budget-category-details">
                                    <div class="budget-category-amount">$${Utils.formatNumber(Math.round(amount))}</div>
                                    <div class="budget-category-percentage">${category.percentage}%</div>
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
                <div class="budget-total">
                    <div class="budget-total-item">
                        <span class="budget-total-label">Total Estimated Cost</span>
                        <span class="budget-total-amount">$${Utils.formatNumber(this.selectedTrip.totalCost)}</span>
                    </div>
                    <div class="budget-total-item">
                        <span class="budget-remaining-label">Remaining Budget</span>
                        <span class="budget-remaining-amount ${
                            this.selectedTrip.budget - this.selectedTrip.totalCost >= 0 ? 'budget-positive' : 'budget-negative'
                        }">
                            $${Utils.formatNumber(this.selectedTrip.budget - this.selectedTrip.totalCost)}
                        </span>
                    </div>
                </div>
            </div>
        `;
    }

    renderTripOverview() {
        const totalDuration = this.selectedTrip.destinations.reduce((total, dest) => total + dest.duration, 0);
        const costPerPerson = Math.round(this.selectedTrip.totalCost / this.selectedTrip.travelers);

        return `
            <div class="trip-overview">
                <h3 class="overview-title">Trip Overview</h3>
                <div class="overview-stats">
                    <div class="overview-stat">
                        <span class="overview-stat-label">Total Duration</span>
                        <span class="overview-stat-value">${totalDuration} days</span>
                    </div>
                    <div class="overview-stat">
                        <span class="overview-stat-label">Destinations</span>
                        <span class="overview-stat-value">${this.selectedTrip.destinations.length}</span>
                    </div>
                    <div class="overview-stat">
                        <span class="overview-stat-label">Cost per Person</span>
                        <span class="overview-stat-value">$${Utils.formatNumber(costPerPerson)}</span>
                    </div>
                </div>
            </div>
        `;
    }

    renderQuickActions() {
        return `
            <div class="quick-actions">
                <h3 class="actions-title">Quick Actions</h3>
                <div class="actions-list">
                    <button class="action-item" data-action="export">Export Itinerary</button>
                    <button class="action-item" data-action="share">Share Trip</button>
                    <button class="action-item" data-action="deals">Find Deals</button>
                    <button class="action-item" data-action="weather">Weather Forecast</button>
                </div>
            </div>
        `;
    }

    bindEvents() {
        const planningElement = document.getElementById('planning');

        planningElement.addEventListener('click', (e) => {
            // Create trip button
            if (e.target.closest('#create-trip-btn')) {
                this.createNewTrip();
            }

            // Edit trip button
            if (e.target.closest('#edit-trip-btn')) {
                this.editTrip();
            }

            // Add destination button
            if (e.target.closest('#add-destination-btn')) {
                this.addDestination();
            }

            // Remove destination button
            if (e.target.closest('.remove-destination-btn')) {
                const destinationId = e.target.closest('.remove-destination-btn').dataset.destinationId;
                this.removeDestination(destinationId);
            }

            // Destination details button
            if (e.target.closest('.destination-details-btn')) {
                const destinationId = e.target.closest('.destination-details-btn').dataset.destinationId;
                this.viewDestinationDetails(destinationId);
            }

            // Quick actions
            if (e.target.closest('.action-item')) {
                const action = e.target.closest('.action-item').dataset.action;
                this.handleQuickAction(action);
            }
        });
    }

    createNewTrip() {
        const newTrip = {
            id: Utils.generateId(),
            name: 'My New Trip',
            startDate: new Date().toISOString().split('T')[0],
            endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            travelers: 1,
            budget: 3000,
            destinations: [],
            totalCost: 0
        };

        this.trips.push(newTrip);
        this.selectedTrip = newTrip;
        this.saveTrips();
        this.render();
        
        Utils.showToast('New trip created!', 'success');
    }

    editTrip() {
        Utils.showToast('Trip editing feature coming soon!', 'info');
    }

    addDestination() {
        // Get saved destinations from home
        const savedDestinations = Storage.get('savedTrips') || [];
        
        if (savedDestinations.length === 0) {
            Utils.showToast('No saved destinations. Add some from the Discover section first!', 'info');
            return;
        }

        // For now, add a random saved destination
        const randomDestinationId = savedDestinations[Math.floor(Math.random() * savedDestinations.length)];
        const destination = DATA.destinations.find(d => d.id === randomDestinationId);
        
        if (destination) {
            const newDestination = {
                id: Utils.generateId(),
                destination: `${destination.name}, ${destination.country}`,
                duration: 3,
                estimatedCost: 1500,
                activities: destination.highlights.slice(0, 3)
            };

            this.selectedTrip.destinations.push(newDestination);
            this.selectedTrip.totalCost += newDestination.estimatedCost;
            this.saveTrips();
            this.render();
            
            Utils.showToast(`${destination.name} added to your trip!`, 'success');
        }
    }

    removeDestination(destinationId) {
        const index = this.selectedTrip.destinations.findIndex(d => d.id === destinationId);
        
        if (index > -1) {
            const destination = this.selectedTrip.destinations[index];
            this.selectedTrip.totalCost -= destination.estimatedCost;
            this.selectedTrip.destinations.splice(index, 1);
            this.saveTrips();
            this.render();
            
            Utils.showToast('Destination removed from trip', 'success');
        }
    }

    viewDestinationDetails(destinationId) {
        Utils.showToast('Destination details feature coming soon!', 'info');
    }

    handleQuickAction(action) {
        switch (action) {
            case 'export':
                this.exportItinerary();
                break;
            case 'share':
                this.shareTrip();
                break;
            case 'deals':
                this.findDeals();
                break;
            case 'weather':
                this.getWeatherForecast();
                break;
            default:
                Utils.showToast('Feature coming soon!', 'info');
        }
    }

    exportItinerary() {
        const itinerary = `
${this.selectedTrip.name}
${this.selectedTrip.startDate} - ${this.selectedTrip.endDate}
${this.selectedTrip.travelers} travelers
Budget: $${Utils.formatNumber(this.selectedTrip.budget)}

Destinations:
${this.selectedTrip.destinations.map((dest, index) => `
${index + 1}. ${dest.destination} (${dest.duration} days)
   Activities: ${dest.activities.join(', ')}
   Estimated Cost: $${Utils.formatNumber(dest.estimatedCost)}
`).join('')}

Total Estimated Cost: $${Utils.formatNumber(this.selectedTrip.totalCost)}
        `.trim();

        Utils.copyToClipboard(itinerary);
    }

    shareTrip() {
        const shareText = `Check out my trip plan: ${this.selectedTrip.name}! ${this.selectedTrip.destinations.length} destinations over ${this.selectedTrip.destinations.reduce((total, dest) => total + dest.duration, 0)} days.`;
        Utils.copyToClipboard(shareText);
    }

    findDeals() {
        Utils.showToast('Searching for deals...', 'info');
        // Simulate finding deals
        setTimeout(() => {
            Utils.showToast('Found 3 new deals for your destinations!', 'success');
        }, 2000);
    }

    getWeatherForecast() {
        Utils.showToast('Getting weather forecast...', 'info');
        // Simulate weather API call
        setTimeout(() => {
            Utils.showToast('Weather forecast: Mostly sunny, perfect for travel!', 'success');
        }, 1500);
    }

    saveTrips() {
        Storage.set('trips', this.trips);
    }

    getTrips() {
        return this.trips;
    }

    getSelectedTrip() {
        return this.selectedTrip;
    }
}

// Initialize planning when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.planningInstance = new TripPlanning();
});