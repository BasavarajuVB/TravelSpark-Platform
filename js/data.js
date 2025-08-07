// Data for the Travel Platform
const DATA = {
    destinations: [
        {
            id: '1',
            name: 'Rajasthan',
            country: 'India',
            image: 'https://images.pexels.com/photos/1603650/pexels-photo-1603650.jpeg?auto=compress&cs=tinysrgb&w=800',
            description: 'Explore magnificent palaces, vibrant markets, and golden deserts in the land of maharajas. Experience royal heritage, camel safaris, and colorful cultural traditions.',
            rating: 4.7,
            reviewCount: 2890,
            budget: 'Budget',
            climate: 'Desert',
            bestTime: 'Oct-Mar',
            highlights: ['Majestic Palaces', 'Desert Safari', 'Cultural Heritage'],
            priceRange: '$30-80/day',
            activities: ['Culture', 'Adventure', 'History'],
            duration: '1 Week'
        },
        {
            id: '2',
            name: 'Kerala',
            country: 'India',
            image: 'https://images.pexels.com/photos/962464/pexels-photo-962464.jpeg?auto=compress&cs=tinysrgb&w=800',
            description: 'God\'s Own Country offers serene backwaters, lush hill stations, pristine beaches, and rejuvenating Ayurvedic treatments in tropical paradise.',
            rating: 4.8,
            reviewCount: 3456,
            budget: 'Budget',
            climate: 'Tropical',
            bestTime: 'Oct-Mar',
            highlights: ['Backwater Cruises', 'Hill Stations', 'Ayurveda Spas'],
            priceRange: '$25-70/day',
            activities: ['Nature', 'Beach', 'Culture'],
            duration: '1 Week'
        },
        {
            id: '3',
            name: 'Goa',
            country: 'India',
            image: 'https://images.pexels.com/photos/3573382/pexels-photo-3573382.jpeg?auto=compress&cs=tinysrgb&w=800',
            description: 'Tropical beach paradise with Portuguese colonial charm, vibrant nightlife, water sports, and delicious seafood cuisine along pristine coastlines.',
            rating: 4.6,
            reviewCount: 4123,
            budget: 'Budget',
            climate: 'Tropical',
            bestTime: 'Nov-Feb',
            highlights: ['Beautiful Beaches', 'Water Sports', 'Nightlife'],
            priceRange: '$20-60/day',
            activities: ['Beach', 'Adventure', 'Food'],
            duration: 'Weekend'
        },
        {
            id: '4',
            name: 'Kashmir',
            country: 'India',
            image: 'https://images.pexels.com/photos/3124111/pexels-photo-3124111.jpeg?auto=compress&cs=tinysrgb&w=800',
            description: 'Paradise on Earth with stunning alpine lakes, snow-capped mountains, houseboats, and beautiful Mughal gardens in the Himalayan valley.',
            rating: 4.9,
            reviewCount: 1876,
            budget: 'Mid-range',
            climate: 'Temperate',
            bestTime: 'Apr-Oct',
            highlights: ['Dal Lake Houseboats', 'Mountain Views', 'Mughal Gardens'],
            priceRange: '$40-100/day',
            activities: ['Nature', 'Adventure', 'Culture'],
            duration: '1 Week'
        },
        {
            id: '5',
            name: 'Santorini',
            country: 'Greece',
            image: 'https://images.pexels.com/photos/161815/santorini-oia-greece-water-161815.jpeg?auto=compress&cs=tinysrgb&w=800',
            description: 'Experience breathtaking sunsets, white-washed buildings, and crystal-clear waters in this iconic Greek island paradise.',
            rating: 4.8,
            reviewCount: 2341,
            budget: 'Mid-range',
            climate: 'Mediterranean',
            bestTime: 'Apr-Oct',
            highlights: ['Stunning Sunsets', 'Volcanic Beaches', 'Wine Tasting'],
            priceRange: '$150-300/day',
            activities: ['Beach', 'Culture', 'Food'],
            duration: 'Weekend'
        },
        {
            id: '6',
            name: 'Kyoto',
            country: 'Japan',
            image: 'https://images.pexels.com/photos/302769/pexels-photo-302769.jpeg?auto=compress&cs=tinysrgb&w=800',
            description: 'Discover ancient temples, traditional gardens, and authentic Japanese culture in this historic former capital.',
            rating: 4.9,
            reviewCount: 1892,
            budget: 'Mid-range',
            climate: 'Temperate',
            bestTime: 'Mar-May, Sep-Nov',
            highlights: ['Ancient Temples', 'Cherry Blossoms', 'Traditional Culture'],
            priceRange: '$120-250/day',
            activities: ['Culture', 'History', 'Nature'],
            duration: '1 Week'
        },
        {
            id: '7',
            name: 'Bali',
            country: 'Indonesia',
            image: 'https://images.pexels.com/photos/2474690/pexels-photo-2474690.jpeg?auto=compress&cs=tinysrgb&w=800',
            description: 'Tropical paradise with lush rice terraces, beautiful beaches, and spiritual temples offering the perfect blend of relaxation and adventure.',
            rating: 4.7,
            reviewCount: 3124,
            budget: 'Budget',
            climate: 'Tropical',
            bestTime: 'Apr-Oct',
            highlights: ['Rice Terraces', 'Beach Clubs', 'Temples'],
            priceRange: '$50-150/day',
            activities: ['Beach', 'Adventure', 'Culture'],
            duration: '2 Weeks'
        },
        {
            id: '8',
            name: 'Paris',
            country: 'France',
            image: 'https://images.pexels.com/photos/338515/pexels-photo-338515.jpeg?auto=compress&cs=tinysrgb&w=800',
            description: 'The City of Light offers world-class museums, exquisite cuisine, and iconic landmarks in the most romantic setting.',
            rating: 4.6,
            reviewCount: 4567,
            budget: 'Luxury',
            climate: 'Temperate',
            bestTime: 'May-Sep',
            highlights: ['Eiffel Tower', 'Louvre Museum', 'Cuisine'],
            priceRange: '$200-400/day',
            activities: ['Culture', 'City', 'Food'],
            duration: '1 Week'
        },
        {
            id: '9',
            name: 'Maldives',
            country: 'Maldives',
            image: 'https://images.pexels.com/photos/1287460/pexels-photo-1287460.jpeg?auto=compress&cs=tinysrgb&w=800',
            description: 'Crystal clear waters, overwater bungalows, and pristine coral reefs make this the ultimate luxury tropical getaway.',
            rating: 4.9,
            reviewCount: 987,
            budget: 'Ultra-luxury',
            climate: 'Tropical',
            bestTime: 'Nov-Apr',
            highlights: ['Overwater Bungalows', 'Coral Reefs', 'Water Sports'],
            priceRange: '$500-1500/day',
            activities: ['Beach', 'Adventure', 'Nature'],
            duration: '1 Week'
        },
        {
            id: '10',
            name: 'Marrakech',
            country: 'Morocco',
            image: 'https://images.pexels.com/photos/739407/pexels-photo-739407.jpeg?auto=compress&cs=tinysrgb&w=800',
            description: 'Immerse yourself in vibrant souks, stunning architecture, and rich Berber culture in this magical North African city.',
            rating: 4.5,
            reviewCount: 1654,
            budget: 'Budget',
            climate: 'Desert',
            bestTime: 'Oct-Apr',
            highlights: ['Medina Souks', 'Majorelle Garden', 'Desert Tours'],
            priceRange: '$60-180/day',
            activities: ['Culture', 'Adventure', 'City'],
            duration: '1 Week'
        }
    ],

    filterOptions: {
        budget: ['Budget', 'Mid-range', 'Luxury', 'Ultra-luxury'],
        climate: ['Tropical', 'Temperate', 'Desert', 'Arctic', 'Mediterranean'],
        activities: ['Adventure', 'Culture', 'Beach', 'City', 'Nature', 'History', 'Food'],
        duration: ['Weekend', '1 Week', '2 Weeks', '1 Month+']
    },

    users: [
        { username: 'Chloe', following: ['Anna', 'Grace'] },
        { username: 'Anna', following: ['Chloe'] },
        { username: 'Grace', following: [] }
    ],

    userProfile: {
        name: 'Chloe Thompson',
        bio: 'Adventure Seeker & Travel Blogger',
        location: 'San Francisco, CA',
        memberSince: '2022',
        avatar: '👤',
        travelStyle: 'Adventure & Exploration',
        budgetRange: '$100-200',
        preferredClimate: 'Temperate',
        tripDuration: 'Long trip (1-2 weeks)'
    },

    journalEntries: [
        {
            id: '1',
            title: 'Amazing Sunset at Santorini',
            location: 'Santorini, Greece',
            date: '2024-05-15',
            content: 'Today was absolutely magical! We watched the most incredible sunset from Oia. The colors painted across the sky were beyond words - deep oranges melting into soft pinks and purples. The white buildings seemed to glow in the golden light. This is why I travel - for moments like these that take your breath away and remind you how beautiful our world is.',
            images: [
                'https://images.pexels.com/photos/161815/santorini-oia-greece-water-161815.jpeg?auto=compress&cs=tinysrgb&w=800',
                'https://images.pexels.com/photos/2166553/pexels-photo-2166553.jpeg?auto=compress&cs=tinysrgb&w=800'
            ],
            mood: '😍',
            weather: 'Sunny',
            tags: ['sunset', 'greece', 'romantic', 'photography'],
            likes: 24,
            isPublic: true
        },
        {
            id: '2',
            title: 'Street Food Adventure in Bangkok',
            location: 'Bangkok, Thailand',
            date: '2024-04-22',
            content: 'Exploring the vibrant street food scene in Bangkok today! Started with the famous mango sticky rice, then tried some incredible pad thai from a street vendor who has been perfecting his recipe for 30 years. The flavors here are so authentic and bold. Every bite is an adventure!',
            images: [
                'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800'
            ],
            mood: '🤤',
            weather: 'Hot & Humid',
            tags: ['food', 'thailand', 'street food', 'culture'],
            likes: 18,
            isPublic: true
        }
    ],

    trips: [
        {
            id: '1',
            name: 'European Adventure',
            startDate: '2024-06-01',
            endDate: '2024-06-14',
            travelers: 2,
            budget: 5000,
            destinations: [
                {
                    id: '1',
                    destination: 'Paris, France',
                    duration: 4,
                    estimatedCost: 1800,
                    activities: ['Eiffel Tower', 'Louvre Museum', 'Seine River Cruise']
                },
                {
                    id: '2',
                    destination: 'Rome, Italy',
                    duration: 4,
                    estimatedCost: 1500,
                    activities: ['Colosseum', 'Vatican City', 'Trevi Fountain']
                },
                {
                    id: '3',
                    destination: 'Barcelona, Spain',
                    duration: 5,
                    estimatedCost: 1400,
                    activities: ['Sagrada Familia', 'Park Güell', 'Gothic Quarter']
                }
            ],
            totalCost: 4700
        }
    ],

    achievements: [
        { id: 1, title: 'First Journey', description: 'Completed your first trip', icon: '🎯', earned: true },
        { id: 2, title: 'Explorer', description: 'Visited 5 countries', icon: '🌍', earned: true },
        { id: 3, title: 'Photographer', description: 'Uploaded 50 photos', icon: '📸', earned: true },
        { id: 4, title: 'Storyteller', description: 'Written 10 journal entries', icon: '📝', earned: false },
        { id: 5, title: 'Globe Trotter', description: 'Visited 10 countries', icon: '✈️', earned: false },
        { id: 6, title: 'Adventure Seeker', description: 'Tried 20 new activities', icon: '🏔️', earned: false }
    ],

    travelStats: {
        countriesVisited: 8,
        totalTrips: 12,
        totalPhotos: 156,
        journalEntries: 8,
        milesFlown: 45280,
        daysAbroad: 89
    },

    recentTrips: [
        {
            id: 1,
            destination: 'Santorini, Greece',
            date: 'May 2024',
            image: 'https://images.pexels.com/photos/161815/santorini-oia-greece-water-161815.jpeg?auto=compress&cs=tinysrgb&w=400',
            duration: '7 days'
        },
        {
            id: 2,
            destination: 'Bangkok, Thailand',
            date: 'April 2024',
            image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400',
            duration: '10 days'
        },
        {
            id: 3,
            destination: 'Tokyo, Japan',
            date: 'March 2024',
            image: 'https://images.pexels.com/photos/302769/pexels-photo-302769.jpeg?auto=compress&cs=tinysrgb&w=400',
            duration: '14 days'
        }
    ]
};

// Storage utilities
const Storage = {
    get: (key) => {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : null;
        } catch (error) {
            console.error('Error getting from storage:', error);
            return null;
        }
    },
    
    set: (key, value) => {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (error) {
            console.error('Error saving to storage:', error);
        }
    },
    
    remove: (key) => {
        try {
            localStorage.removeItem(key);
        } catch (error) {
            console.error('Error removing from storage:', error);
        }
    }
};