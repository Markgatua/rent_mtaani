// Shared properties data for the entire application
// Properties are categorized as 'rent' or 'sale'

export const properties = [
  // Properties for Rent
  {
    id: 1,
    category: 'rent',
    image: '/images/aprtment.jpg',
    price: 850000,
    period: '/ mo',
    address: '123 Luxury Street, Runda',
    beds: 5,
    baths: 4,
    sqft: '5,500',
    featured: true,
    title: 'Luxury 5BR Villa',
    location: 'Runda, Nairobi',
    area: 5500,
    availability: 'available',
    type: '5 Bedroom',
    images: ['/images/aprtment.jpg', '/images/new-appartment.jpg'],
    video: null,
    features: ['Parking', 'Security', 'Garden', 'Swimming Pool', 'Borehole'],
    description: 'Beautiful luxury villa in Runda with stunning views and premium amenities.',
    vacateDate: null,
    agentId: 1 // Knight Frank
  },
  {
    id: 2,
    category: 'rent',
    image: '/images/new-appartment.jpg',
    price: 1200000,
    period: '/ mo',
    address: '456 Premium Avenue, Karen',
    beds: 6,
    baths: 5,
    sqft: '7,200',
    featured: true,
    title: 'Premium 6BR Estate',
    location: 'Karen, Nairobi',
    area: 7200,
    availability: 'available',
    type: '6 Bedroom',
    images: ['/images/new-appartment.jpg', '/images/aprtment.jpg'],
    video: null,
    features: ['Parking', 'Security', 'Garden', 'Swimming Pool', 'Gym', 'Home Theater'],
    description: 'Exclusive premium estate in Karen with extensive grounds and luxury features.',
    vacateDate: null,
    agentId: 1 // Knight Frank
  },
  {
    id: 3,
    category: 'rent',
    image: '/images/aprtment.jpg',
    price: 950000,
    period: '/ mo',
    address: '789 Elite Road, Muthaiga',
    beds: 5,
    baths: 4,
    sqft: '6,000',
    featured: true,
    title: 'Elite 5BR Mansion',
    location: 'Muthaiga, Nairobi',
    area: 6000,
    availability: 'available_soon',
    type: '5 Bedroom',
    images: ['/images/aprtment.jpg', '/images/new-appartment.jpg'],
    video: null,
    features: ['Parking', 'Security', 'Garden', 'Swimming Pool', 'Servant Quarter'],
    description: 'Magnificent elite mansion in Muthaiga with stunning architecture.',
    vacateDate: '2026-01-15',
    agentId: 2 // Tysons Limited
  },
  {
    id: 4,
    category: 'rent',
    image: '/images/new-appartment.jpg',
    price: 1500000,
    period: '/ mo',
    address: '321 Grand Estate, Lavington',
    beds: 7,
    baths: 6,
    sqft: '8,500',
    featured: true,
    title: 'Grand 7BR Estate',
    location: 'Lavington, Nairobi',
    area: 8500,
    availability: 'available',
    type: '7 Bedroom',
    images: ['/images/new-appartment.jpg', '/images/aprtment.jpg'],
    video: null,
    features: ['Parking', 'Security', 'Garden', 'Swimming Pool', 'Gym', 'Tennis Court'],
    description: 'Spacious grand estate perfect for large families in Lavington.',
    vacateDate: null,
    agentId: 2 // Tysons Limited
  },
  {
    id: 5,
    category: 'rent',
    image: '/images/aprtment.jpg',
    price: 750000,
    period: '/ mo',
    address: '555 Executive Villa, Westlands',
    beds: 4,
    baths: 3,
    sqft: '4,800',
    featured: true,
    title: 'Executive 4BR Villa',
    location: 'Westlands, Nairobi',
    area: 4800,
    availability: 'available',
    type: '4 Bedroom',
    images: ['/images/aprtment.jpg', '/images/new-appartment.jpg'],
    video: null,
    features: ['Parking', 'Security', 'Garden', 'Gym'],
    description: 'Modern executive villa in the heart of Westlands.',
    vacateDate: null,
    // This property is managed directly by the landlord (owner)
    owner: {
      name: 'John Mwangi',
      phone: '+254 722 555 111',
      email: 'john.mwangi@example.com'
    }
  },
  {
    id: 6,
    category: 'rent',
    image: '/images/new-appartment.jpg',
    price: 1100000,
    period: '/ mo',
    address: '678 Royal Drive, Kilimani',
    beds: 6,
    baths: 5,
    sqft: '6,800',
    featured: true,
    title: 'Royal 6BR Residence',
    location: 'Kilimani, Nairobi',
    area: 6800,
    availability: 'available',
    type: '6 Bedroom',
    images: ['/images/new-appartment.jpg', '/images/aprtment.jpg'],
    video: null,
    features: ['Parking', 'Security', 'Garden', 'Swimming Pool', 'Servant Quarter'],
    description: 'Royal residence in Kilimani with premium finishes and amenities.',
    vacateDate: null,
    agentId: 3 // Coldwell Banker
  },
  {
    id: 7,
    category: 'rent',
    image: '/images/aprtment.jpg',
    price: 1350000,
    period: '/ mo',
    address: '234 Prestige Lane, Gigiri',
    beds: 7,
    baths: 6,
    sqft: '7,800',
    featured: true,
    title: 'Prestige 7BR Mansion',
    location: 'Gigiri, Nairobi',
    area: 7800,
    availability: 'available_soon',
    type: '7 Bedroom',
    images: ['/images/aprtment.jpg', '/images/new-appartment.jpg'],
    video: null,
    features: ['Parking', 'Security', 'Garden', 'Swimming Pool', 'Gym', 'Home Theater'],
    description: 'Prestigious mansion in Gigiri with extensive grounds.',
    vacateDate: '2026-02-01',
    agentId: 4 // Re/Max Kenya
  },
  {
    id: 8,
    category: 'rent',
    image: '/images/new-appartment.jpg',
    price: 680000,
    period: '/ mo',
    address: '890 Luxury Court, Kileleshwa',
    beds: 4,
    baths: 4,
    sqft: '5,200',
    featured: true,
    title: 'Luxury 4BR Apartment',
    location: 'Kileleshwa, Nairobi',
    area: 5200,
    availability: 'available',
    type: '4 Bedroom',
    images: ['/images/new-appartment.jpg', '/images/aprtment.jpg'],
    video: null,
    features: ['Parking', 'Security', 'Gym', 'Concierge', 'Rooftop Terrace'],
    description: 'Luxury apartment in Kileleshwa with modern amenities.',
    vacateDate: null,
    agentId: 4, // Re/Max Kenya
    // Additional fields for a more detailed property page
    deposit: 140000,
    pricingFees: {
      garbageFees: 0,
      securityFees: 0,
      waterDeposit: 0,
      keyReplacement: 0,
      paintingFee: 0,
      maintenanceFee: 0,
      cleaningFee: 0
    },
    keyDetails: {
      unitType: 'Four Bedroom apartments',
      locationName: 'Kileleshwa',
      streetLandmark: 'Kileleshwa',
      managedBy: 'Foqus Home Properties'
    }
  },
  // Properties for Sale
  {
    id: 101,
    category: 'sale',
    image: '/images/new-appartment.jpg',
    price: 18500000,
    period: '',
    address: 'Modern 3BR Townhouse, Kilimani',
    beds: 3,
    baths: 3,
    sqft: '1,800',
    featured: true,
    title: 'Modern 3BR Townhouse',
    location: 'Kilimani, Nairobi',
    area: 1800,
    availability: 'available',
    type: '3 Bedroom',
    images: ['/images/new-appartment.jpg', '/images/aprtment.jpg'],
    video: null,
    features: ['Parking', 'Security', 'Garden', 'Servant Quarter'],
    description: 'Beautiful modern townhouse in a quiet residential area of Kilimani.',
    vacateDate: null
  },
  {
    id: 102,
    category: 'sale',
    image: '/images/aprtment.jpg',
    price: 45000000,
    period: '',
    address: 'Luxury 4BR Villa, Karen',
    beds: 4,
    baths: 4,
    sqft: '3,500',
    featured: true,
    title: 'Luxury 4BR Villa',
    location: 'Karen, Nairobi',
    area: 3500,
    availability: 'available_soon',
    type: '4 Bedroom',
    images: ['/images/aprtment.jpg', '/images/new-appartment.jpg'],
    video: null,
    features: ['Swimming Pool', 'Garden', 'Parking', 'Security', 'Borehole'],
    description: 'Exclusive villa in Karen with stunning views and premium amenities.',
    vacateDate: '2026-03-15'
  },
  {
    id: 103,
    category: 'sale',
    image: '/images/new-appartment.jpg',
    price: 12500000,
    period: '',
    address: 'Executive 2BR Apartment, Westlands',
    beds: 2,
    baths: 2,
    sqft: '1,200',
    featured: true,
    title: 'Executive 2BR Apartment',
    location: 'Westlands, Nairobi',
    area: 1200,
    availability: 'available',
    type: '2 Bedroom',
    images: ['/images/new-appartment.jpg', '/images/aprtment.jpg'],
    video: null,
    features: ['Parking', 'Security', 'Gym', 'Concierge'],
    description: 'Modern apartment in the heart of Westlands with city views.',
    vacateDate: null
  },
  {
    id: 104,
    category: 'sale',
    image: '/images/aprtment.jpg',
    price: 75000000,
    period: '',
    address: 'Spacious 5BR Mansion, Runda',
    beds: 5,
    baths: 5,
    sqft: '5,000',
    featured: true,
    title: 'Spacious 5BR Mansion',
    location: 'Runda, Nairobi',
    area: 5000,
    availability: 'available',
    type: '5 Bedroom',
    images: ['/images/aprtment.jpg', '/images/new-appartment.jpg'],
    video: null,
    features: ['Garden', 'Parking', 'Security', 'Swimming Pool', 'Home Theater'],
    description: 'Magnificent mansion in Runda with extensive grounds and luxury features.',
    vacateDate: null
  },
  {
    id: 105,
    category: 'sale',
    image: '/images/new-appartment.jpg',
    price: 8500000,
    period: '',
    address: 'Cozy 1BR Condo, Parklands',
    beds: 1,
    baths: 1,
    sqft: '650',
    featured: true,
    title: 'Cozy 1BR Condo',
    location: 'Parklands, Nairobi',
    area: 650,
    availability: 'available_soon',
    type: '1 Bedroom',
    images: ['/images/new-appartment.jpg', '/images/aprtment.jpg'],
    video: null,
    features: ['Parking', 'Security', 'Gym'],
    description: 'Compact and stylish condo perfect for first-time buyers.',
    vacateDate: '2026-04-01'
  },
  {
    id: 106,
    category: 'sale',
    image: '/images/aprtment.jpg',
    price: 28000000,
    period: '',
    address: 'Family 4BR Bungalow, Lavington',
    beds: 4,
    baths: 3,
    sqft: '2,800',
    featured: true,
    title: 'Family 4BR Bungalow',
    location: 'Lavington, Nairobi',
    area: 2800,
    availability: 'available',
    type: '4 Bedroom',
    images: ['/images/aprtment.jpg', '/images/new-appartment.jpg'],
    video: null,
    features: ['Garden', 'Parking', 'Security', 'Borehole'],
    description: 'Spacious family bungalow in a family-friendly neighborhood.',
    vacateDate: null
  }
]

// Helper functions to filter properties
export const getRentalProperties = () => {
  return properties.filter(property => property.category === 'rent')
}

export const getSaleProperties = () => {
  return properties.filter(property => property.category === 'sale')
}

export const getFeaturedProperties = (category = null) => {
  if (category) {
    return properties.filter(property => property.featured && property.category === category)
  }
  return properties.filter(property => property.featured)
}

export const getPropertyById = (id) => {
  return properties.find(property => property.id === parseInt(id))
}

export const getPropertiesByAgent = (agentId) => {
  return properties.filter(property => property.agentId === parseInt(agentId))
}

// Agent data
export const agents = [
  {
    id: 1,
    name: 'Knight Frank',
    logo: '/logos/knight-frank.jpeg',
  },
  {
    id: 2,
    name: 'Tysons Limited',
    logo: '/logos/TysonPM-Logo.png',
  },
  {
    id: 3,
    name: 'Coldwell Banker',
    logo: '/logos/Coldwell-Banker.png',
  },
  {
    id: 4,
    name: 'Re/Max Kenya',
    logo: '/logos/Re-Max-Kenya.png',
  }
]

export const getAgentById = (id) => {
  return agents.find(agent => agent.id === parseInt(id))
}

// Locations data to support filters (major Kenyan cities and some common sub-locations)
export const locationsByCity = {
  Nairobi: ['Kileleshwa', 'Westlands', 'Kilimani', 'Karen', 'Lavington', 'Runda', 'Gigiri', 'Parklands', 'Kilimani', 'CBD', 'Langata', 'Rongai'],
  Nakuru: ['Mawanga', 'Bondeni', 'Nakuru CBD', 'Bahati', 'Milimani', 'Lanet', 'Kiamunyi'],
  Mombasa: ['Nyali', 'Mtwapa', 'Tudor', 'Kizingo', 'Likoni', 'Bamburi', 'Mvita'],
  Kisumu: ['Milimani', 'Migosi', 'CBD', 'Kisumu East', 'Kondele'],
  Eldoret: ['Kapseret', 'Kimumu', 'CBD', 'Langas', 'Riat'],
  Thika: ['Township', 'Kiganjo', 'Kamenu', 'Ruiru', 'Jagama'],
  Meru: ['Town', 'Muguga', 'Maua', 'Ngaararia'],
  Nyeri: ['Town', 'Karatina', 'Tetu'],
  Naivasha: ['Karagita', 'Mbaruk', 'Naivasha Town'],
  Kiambu: ['Ruiru', 'Thika Road', 'Kiambu Town']
}

