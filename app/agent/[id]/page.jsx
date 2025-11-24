"use client"

import { useState, useMemo, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import NavigationBar from '@/components/NavigationBar'
import TopBar from '@/components/TopBar'
import SocialSidebar from '@/components/social/SocialSidebar'
import Footer from '@/components/Footer'
import { MapPin, Bed, Bath, Square, ChevronLeft, ChevronRight, ArrowLeft, Home, TrendingUp, Award, ArrowUpRight } from 'lucide-react'
import { getPropertiesByAgent, getAgentById, locationsByCity } from '@/data/properties'

export default function AgentPropertiesPage() {
  const params = useParams()
  const router = useRouter()
  const [currentPage, setCurrentPage] = useState(1)
  
  const agentId = params.id
  const agent = getAgentById(agentId)
  const agentProperties = getPropertiesByAgent(agentId)

  // Filter state
  const [selectedCity, setSelectedCity] = useState('')
  const [selectedSublocation, setSelectedSublocation] = useState('')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [bedsFilter, setBedsFilter] = useState('')
  const [bathsFilter, setBathsFilter] = useState('')

  // Derived list of sublocations for the selected city
  const sublocations = useMemo(() => {
    if (!selectedCity) return []
    return locationsByCity[selectedCity] || []
  }, [selectedCity])

  // Filtered properties based on left-side filters
  const filteredProperties = useMemo(() => {
    return agentProperties.filter(p => {
      // City filter: check if property.location or address includes the city
      if (selectedCity) {
        const inCity = (p.location || p.address || '').toLowerCase().includes(selectedCity.toLowerCase())
        if (!inCity) return false
      }

      // Sublocation filter
      if (selectedSublocation) {
        const inSubloc = (p.location || p.address || '').toLowerCase().includes(selectedSublocation.toLowerCase())
        if (!inSubloc) return false
      }

      // Price filter
      if (minPrice) {
        if (Number(p.price) < Number(minPrice)) return false
      }
      if (maxPrice) {
        if (Number(p.price) > Number(maxPrice)) return false
      }

      // Beds/Baths filter
      if (bedsFilter) {
        if (Number(p.beds) < Number(bedsFilter)) return false
      }
      if (bathsFilter) {
        if (Number(p.baths) < Number(bathsFilter)) return false
      }

      return true
    })
  }, [agentProperties, selectedCity, selectedSublocation, minPrice, maxPrice, bedsFilter, bathsFilter])

  // When filters change we reset to first page
  useEffect(() => {
    setCurrentPage(1)
  }, [selectedCity, selectedSublocation, minPrice, maxPrice, bedsFilter, bathsFilter])

  if (!agent) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Agent Not Found</h1>
          <button
            onClick={() => router.push('/')}
            className="bg-[#718ba1] text-white px-6 py-2 rounded-lg hover:bg-[#718ba1]/80"
          >
            Back to Home
          </button>
        </div>
      </div>
    )
  }

  // Pagination
  const itemsPerPage = 9
  const totalPages = Math.ceil(filteredProperties.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const displayedProperties = filteredProperties.slice(startIndex, endIndex)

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

  const formatPrice = (price) => `KSh ${price.toLocaleString()}/month`

  return (
    <div className="min-h-screen bg-gray-50">
      <TopBar />
      <NavigationBar />
      <SocialSidebar />

      {/* Modern Hero Section */}
      <section className="relative h-[70vh] min-h-[600px] bg-gradient-to-br from-[#718ba1] via-[#5a7080] to-[#4a5d6b] overflow-hidden pt-24">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }}></div>
        </div>

        {/* Animated Background Elements */}
        <div className="absolute top-20 right-20 w-72 h-72 bg-[#93c15f]/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-[#718ba1]/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>

        {/* Content */}
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
              {/* Agent Logo Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 50 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="relative"
              >
                <div className="relative w-48 h-48 lg:w-64 lg:h-64 bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-6 flex items-center justify-center transform hover:scale-105 transition-transform duration-300">
                  <div className="absolute inset-0 bg-gradient-to-br from-white to-gray-50 rounded-2xl"></div>
                  <div className="absolute -top-4 -right-4 w-24 h-24 bg-[#93c15f] rounded-full opacity-20 blur-xl"></div>
                  <img
                    src={agent.logo}
                    alt={`${agent.name} logo`}
                    className="relative z-10 max-w-full max-h-full object-contain"
                    onError={(e) => {
                      e.target.src = '/images/new-appartment.jpg'
                      e.target.className = 'relative z-10 w-full h-full object-cover rounded-xl'
                    }}
                  />
                </div>
              </motion.div>

              {/* Agent Info */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                className="flex-1 text-center lg:text-left"
              >
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6"
                >
                  <Award className="w-5 h-5 text-white" />
                  <span className="text-white text-sm font-medium">Exclusive Agent</span>
                </motion.div>

                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 drop-shadow-lg">
                  {agent.name}
                </h1>

                <p className="text-xl md:text-2xl text-white/90 mb-8 font-light">
                  Your Trusted Real Estate Partner
                </p>

                {/* Stats Cards */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="flex flex-wrap gap-4 justify-center lg:justify-start"
                >
                  <div className="bg-white/10 backdrop-blur-md rounded-xl px-6 py-4 border border-white/20 hover:bg-white/20 transition-all duration-300">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-[#93c15f] rounded-lg flex items-center justify-center">
                        <Home className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-white">{agentProperties.length}</div>
                        <div className="text-sm text-white/80">Properties</div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white/10 backdrop-blur-md rounded-xl px-6 py-4 border border-white/20 hover:bg-white/20 transition-all duration-300">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-[#93c15f] rounded-lg flex items-center justify-center">
                        <TrendingUp className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-white">100%</div>
                        <div className="text-sm text-white/80">Satisfaction</div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Back Button - Floating */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          onClick={() => router.push('/')}
          className="absolute top-32 left-8 z-20 flex items-center gap-2 bg-white/10 backdrop-blur-md text-white px-4 py-2 rounded-full hover:bg-white/20 transition-all duration-300 border border-white/20"
        >
          <ArrowLeft className="h-5 w-5" />
          <span className="hidden sm:inline">Back</span>
        </motion.button>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center"
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-3 bg-white/50 rounded-full mt-2"
            />
          </motion.div>
        </motion.div>
      </section>

      {/* Properties Section */}
      <main className="bg-gradient-to-b from-gray-50 to-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12"
          >
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                Properties Managed by {agent.name}
              </h2>
              <p className="text-gray-600 text-lg">
                Showing {filteredProperties.length > 0 ? `${startIndex + 1}-${Math.min(endIndex, filteredProperties.length)} of ${filteredProperties.length}` : `0 of ${filteredProperties.length}`} results
              </p>
            </div>
          </motion.div>

          {/* Property Grid */}
          {displayedProperties.length > 0 ? (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-12">
                {/* Left: Filters */}
                <div className="hidden lg:block bg-white rounded-2xl p-6 border border-gray-100">
                  <h3 className="text-lg font-semibold mb-4">Search & Filters</h3>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                      <select value={selectedCity} onChange={(e) => { setSelectedCity(e.target.value); setSelectedSublocation('') }} className="w-full px-3 py-2 border rounded-lg">
                        <option value="">All Cities</option>
                        {Object.keys(locationsByCity).map(city => (
                          <option key={city} value={city}>{city}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Area / Sublocation</label>
                      <select value={selectedSublocation} onChange={(e) => setSelectedSublocation(e.target.value)} disabled={!selectedCity} className="w-full px-3 py-2 border rounded-lg">
                        <option value="">All Areas</option>
                        {sublocations.map(s => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Min Price (KSh)</label>
                      <input type="number" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} placeholder="0" className="w-full px-3 py-2 border rounded-lg" />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Max Price (KSh)</label>
                      <input type="number" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} placeholder="Any" className="w-full px-3 py-2 border rounded-lg" />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Min Beds</label>
                        <select value={bedsFilter} onChange={(e) => setBedsFilter(e.target.value)} className="w-full px-3 py-2 border rounded-lg">
                          <option value="">Any</option>
                          {[1,2,3,4,5,6,7].map(n => <option key={n} value={n}>{n}+</option>)}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Min Baths</label>
                        <select value={bathsFilter} onChange={(e) => setBathsFilter(e.target.value)} className="w-full px-3 py-2 border rounded-lg">
                          <option value="">Any</option>
                          {[1,2,3,4,5].map(n => <option key={n} value={n}>{n}+</option>)}
                        </select>
                      </div>
                    </div>

                    <div className="flex gap-2 mt-2">
                      <button onClick={() => { setSelectedCity(''); setSelectedSublocation(''); setMinPrice(''); setMaxPrice(''); setBedsFilter(''); setBathsFilter('') }} className="flex-1 px-4 py-2 bg-gray-100 rounded-lg">Reset</button>
                    </div>
                  </div>
                </div>

                {/* Right: Properties grid (span 3 columns) */}
                <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
                {displayedProperties.map((property, index) => (
                  <motion.div
                    key={property.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                    className="group relative bg-white rounded-3xl shadow-lg overflow-hidden border border-gray-100 hover:border-transparent hover:shadow-2xl transition-all duration-500 cursor-pointer"
                    onClick={() => router.push(`/for-rent/${property.id}`)}
                  >
                    {/* Image Section */}
                    <div className="relative h-64 overflow-hidden">
                      <img
                        src={property.image}
                        alt={property.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent"></div>

                      <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${property.availability === 'available' ? 'bg-[#93c15f]' : 'bg-orange-500'} text-white`}>
                          {property.availability === 'available' ? 'Available Now' : 'Available Soon'}
                        </span>
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/20 text-white backdrop-blur-sm border border-white/30">
                          {property.type}
                        </span>
                      </div>

                      <div className="absolute bottom-4 left-4 text-white">
                        <p className="text-sm uppercase tracking-[0.2em] text-white/70">Starting From</p>
                        <p className="text-3xl font-bold">{formatPrice(property.price)}</p>
                      </div>

                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        className="absolute top-4 right-4 bg-white/90 text-[#1e3a5f] rounded-full p-3 shadow-lg transition-colors hover:bg-white flex items-center gap-2 text-sm font-semibold"
                      >
                        View
                        <ArrowUpRight className="w-4 h-4" />
                      </motion.button>
                    </div>

                    {/* Content */}
                    <div className="p-6 space-y-5">
                      <div>
                        <h3 className="text-2xl font-semibold text-gray-900 mb-2 group-hover:text-[#718ba1] transition-colors">
                          {property.title}
                        </h3>
                        <div className="flex items-center text-gray-500 text-sm">
                          <MapPin className="h-4 w-4 mr-2 text-[#718ba1]" />
                          <span>{property.location}</span>
                        </div>
                      </div>

                      <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
                        <div className="flex items-center justify-between text-sm text-gray-600">
                          <div className="flex items-center gap-2">
                            <Bed className="h-5 w-5 text-[#718ba1]" />
                            <span>{property.beds} Beds</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Bath className="h-5 w-5 text-[#718ba1]" />
                            <span>{property.baths} Baths</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Square className="h-5 w-5 text-[#718ba1]" />
                            <span>{property.sqft} sqft</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs text-gray-400 uppercase tracking-[0.3em]">Managed By</p>
                          <p className="text-sm font-medium text-gray-700">{agent.name}</p>
                        </div>
                        <button
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#718ba1] text-white text-sm font-medium shadow-md transition-all duration-300 hover:bg-[#5a7080]"
                        >
                          Explore
                          <ArrowUpRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-between">
                  <div className="text-gray-600">
                    {filteredProperties.length > 0 ? `${startIndex + 1}-${Math.min(endIndex, filteredProperties.length)} of ${filteredProperties.length}` : `0 of ${filteredProperties.length}`} property available
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handlePrevious}
                      disabled={currentPage === 1}
                      className={`px-4 py-2 rounded-lg transition-colors ${
                        currentPage === 1
                          ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                          : 'bg-[#718ba1] text-white hover:bg-[#5a7080]'
                      }`}
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    
                    <div className="flex gap-2">
                      {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                        let pageNum
                        if (totalPages <= 5) {
                          pageNum = i + 1
                        } else if (currentPage <= 3) {
                          pageNum = i + 1
                        } else if (currentPage >= totalPages - 2) {
                          pageNum = totalPages - 4 + i
                        } else {
                          pageNum = currentPage - 2 + i
                        }
                        
                        return (
                          <button
                            key={pageNum}
                            onClick={() => {
                              setCurrentPage(pageNum)
                              window.scrollTo({ top: 0, behavior: 'smooth' })
                            }}
                            className={`px-4 py-2 rounded-lg transition-colors ${
                              currentPage === pageNum
                                ? 'bg-[#718ba1] text-white'
                                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                            }`}
                          >
                            {pageNum}
                          </button>
                        )
                      })}
                    </div>

                    <button
                      onClick={handleNext}
                      disabled={currentPage === totalPages}
                      className={`px-4 py-2 rounded-lg transition-colors ${
                        currentPage === totalPages
                          ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                          : 'bg-[#718ba1] text-white hover:bg-[#5a7080]'
                      }`}
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">No properties available for this agent.</p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}

