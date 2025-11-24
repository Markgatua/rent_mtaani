'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import NavigationBar from '@/components/NavigationBar'
import TopBar from '@/components/TopBar'
import SplitHero from '@/components/SplitHero'
import SignInModal from '@/components/SignInModal'
import SocialSidebar from '@/components/social/SocialSidebar'
import { Search, MapPin, Bed, Bath, Square, Filter, ChevronLeft, ChevronRight } from 'lucide-react'
import { getRentalProperties } from '@/data/properties'

export default function ForRentPage() {
  const router = useRouter()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedType, setSelectedType] = useState('')
  const [selectedLocation, setSelectedLocation] = useState('')
  const [priceRange, setPriceRange] = useState({ min: '', max: '' })
  const [currentPage, setCurrentPage] = useState(1)

  // Get rental properties from shared data
  const rentalProperties = getRentalProperties()

  // Dynamically generate property types and locations from the data
  const propertyTypes = [...new Set(rentalProperties.map(p => p.type))].sort()
  const locations = [...new Set(rentalProperties.map(p => p.location.split(',')[1]?.trim() || p.location.split(',')[0]?.trim() || p.location))].sort()

  const filteredProperties = rentalProperties.filter(property => {
    const matchesSearch = property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         property.location.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = !selectedType || property.type === selectedType
    const matchesLocation = !selectedLocation || property.location.includes(selectedLocation)
    const matchesPrice = (!priceRange.min || property.price >= parseInt(priceRange.min)) &&
                        (!priceRange.max || property.price <= parseInt(priceRange.max))

    return matchesSearch && matchesType && matchesLocation && matchesPrice
  })

  // Pagination logic
  const itemsPerPage = 15
  const totalPages = Math.ceil(filteredProperties.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const displayedProperties = filteredProperties.slice(startIndex, endIndex)

  // Reset to page 1 when filters change
  const handleFilterChange = () => {
    setCurrentPage(1)
  }

  const handlePrevious = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <TopBar />
      <NavigationBar onJoinClick={() => setIsModalOpen(true)} />
      <SocialSidebar />

      {/* Split Hero Section */}
      <SplitHero
        title="Find Your Perfect Rental"
        subtitle="Discover amazing rental properties across Kenya with our comprehensive search and filter options."
        categoryName="Property Rentals"
        imagePath="/images/new-appartment.jpg"
        rightBgColor="#93c15f"
        minHeight={500}
        leftPercent={55}
      />

      {/* Search and Filter Section */}
      <section className="py-12 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gray-50 rounded-2xl shadow-xl p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              {/* Search Bar */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  placeholder="Search properties..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value)
                    handleFilterChange()
                  }}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>

              {/* Property Type */}
              <div className="relative">
                <Bed className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <select
                  value={selectedType}
                  onChange={(e) => {
                    setSelectedType(e.target.value)
                    handleFilterChange()
                  }}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent appearance-none"
                >
                  <option value="">Property Type</option>
                  {propertyTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              {/* Location */}
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <select
                  value={selectedLocation}
                  onChange={(e) => {
                    setSelectedLocation(e.target.value)
                    handleFilterChange()
                  }}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent appearance-none"
                >
                  <option value="">Location</option>
                  {locations.map(location => (
                    <option key={location} value={location}>{location}</option>
                  ))}
                </select>
              </div>

              {/* Price Range */}
              <div className="flex space-x-2">
                <input
                  type="number"
                  placeholder="Min Price"
                  value={priceRange.min}
                  onChange={(e) => {
                    setPriceRange({...priceRange, min: e.target.value})
                    handleFilterChange()
                  }}
                  className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
                />
                <input
                  type="number"
                  placeholder="Max Price"
                  value={priceRange.max}
                  onChange={(e) => {
                    setPriceRange({...priceRange, max: e.target.value})
                    handleFilterChange()
                  }}
                  className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
                />
              </div>
            </div>

            {/* Search Button */}
            <div className="text-center">
              <button className="bg-[#93c15f] text-white px-8 py-3 rounded-lg hover:bg-[#93c15f]/80 transition-colors duration-200 font-semibold flex items-center justify-center mx-auto">
                <Search className="h-5 w-5 mr-2" />
                Search Rentals
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900">
              Available Rentals ({filteredProperties.length})
            </h2>
            <div className="flex items-center text-gray-600">
              <Filter className="h-5 w-5 mr-2" />
              Filters applied
            </div>
          </div>

          {/* Property Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayedProperties.map((property) => (
              <div key={property.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="relative">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-primary text-white px-3 py-1 rounded-full text-sm font-semibold">
                    KSh {property.price.toLocaleString()}/month
                  </div>
                  {property.availability === 'available_soon' && (
                    <div className="absolute top-4 left-4 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      Available {new Date(property.vacateDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </div>
                  )}
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{property.title}</h3>
                  <div className="flex items-center text-gray-600 mb-3">
                    <MapPin className="h-4 w-4 mr-1" />
                    {property.location}
                  </div>

                  <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                    <div className="flex items-center">
                      <Bed className="h-4 w-4 mr-1" />
                      {property.beds} bed{property.beds > 1 ? 's' : ''}
                    </div>
                    <div className="flex items-center">
                      <Bath className="h-4 w-4 mr-1" />
                      {property.baths} bath{property.baths > 1 ? 's' : ''}
                    </div>
                    <div className="flex items-center">
                      <Square className="h-4 w-4 mr-1" />
                      {property.area} sqft
                    </div>
                  </div>

                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{property.description}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {property.features.slice(0, 3).map((feature, index) => (
                      <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs">
                        {feature}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => router.push(`/for-rent/${property.id}`)}
                    className="w-full bg-[#718ba1] text-white py-3 rounded-lg hover:bg-[#718ba1]/80 transition-colors duration-200 font-semibold"
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination Controls */}
          {filteredProperties.length > itemsPerPage && (
            <div className="flex justify-center items-center gap-4 mt-12">
              <button
                onClick={handlePrevious}
                disabled={currentPage === 1}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-colors duration-200 ${
                  currentPage === 1
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-[#718ba1] text-white hover:bg-[#718ba1]/80'
                }`}
              >
                <ChevronLeft className="h-5 w-5" />
                Previous
              </button>
              
              <div className="text-gray-700 font-medium">
                Page {currentPage} of {totalPages}
              </div>
              
              <button
                onClick={handleNext}
                disabled={currentPage === totalPages}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-colors duration-200 ${
                  currentPage === totalPages
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-[#718ba1] text-white hover:bg-[#718ba1]/80'
                }`}
              >
                Next
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          )}

          {filteredProperties.length === 0 && (
            <div className="text-center py-16">
              <div className="text-gray-400 mb-4">
                <Search className="h-16 w-16 mx-auto" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No properties found</h3>
              <p className="text-gray-600">Try adjusting your search criteria or filters.</p>
            </div>
          )}
        </div>
      </section>



      <SignInModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  )
}
