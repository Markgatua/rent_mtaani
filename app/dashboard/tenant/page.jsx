'use client'
export const dynamic = 'force-dynamic'

import React, { useState, useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search, Home, Heart, Calendar, MessageCircle, Bell, User, Settings,
  MapPin, Bed, Bath, Square, Filter, Clock, TrendingUp, CheckCircle2,
  ArrowRight, Star, Eye, Share2, Phone, X, Calendar as CalendarIcon
} from 'lucide-react'
import { getRentalProperties, getPropertyById } from '@/data/properties'
import { getCurrentUser, isAuthenticated, logout } from '@/lib/auth'
import { getApplicationsByUserId, createApplication } from '@/lib/applications'
import NavigationBar from '@/components/NavigationBar'
import TopBar from '@/components/TopBar'

// Create a wrapper component that uses useSearchParams
function TenantDashboardContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [searchQuery, setSearchQuery] = useState('')
  const [showFilters, setShowFilters] = useState(false)
  const [activeTab, setActiveTab] = useState('recommendations')
  const [currentUser, setCurrentUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [showApplicationModal, setShowApplicationModal] = useState(false)
  const [selectedProperty, setSelectedProperty] = useState(null)
  const [applicationForm, setApplicationForm] = useState({
    preferredMoveInDate: '',
    numberOfOccupants: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState({ type: '', text: '' })
  const [userApplications, setUserApplications] = useState([])
  
  // Get logged-in user data
  useEffect(() => {
    const user = getCurrentUser()
    if (!user || !isAuthenticated()) {
      router.push('/login?role=tenant')
      return
    }
    if (user.role !== 'tenant') {
      router.push('/login?role=tenant')
      return
    }
    setCurrentUser(user)
    setIsLoading(false)

    // Load user applications
    const applications = getApplicationsByUserId(user.id)
    setUserApplications(applications)
  }, [router])

  // Check for property and action query parameters
  useEffect(() => {
    const propertyId = searchParams.get('property')
    const action = searchParams.get('action')

    if (propertyId && action === 'apply' && currentUser) {
      const property = getPropertyById(propertyId)
      if (property) {
        setSelectedProperty(property)
        setShowApplicationModal(true)
        setActiveTab('applications')
      }
    }
  }, [searchParams, currentUser])

  // Show loading state while checking authentication
  if (isLoading || !currentUser) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#93c15f] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    )
  }
  
  // User data (fallback to defaults if user not loaded yet)
  const tenantName = currentUser?.name || 'Guest'
  const newMatches = 5
  const savedProperties = 8
  const upcomingTours = 2

  // Handle logout
  const handleLogout = () => {
    logout()
    router.push('/login?role=tenant')
  }
  
  // Handle application submission
  const handleApplicationSubmit = async (e) => {
    e.preventDefault()
    if (!selectedProperty || !currentUser) return

    setIsSubmitting(true)
    setSubmitMessage({ type: '', text: '' })

    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000))

      const result = createApplication(
        currentUser.id,
        selectedProperty.id,
        selectedProperty,
        applicationForm
      )

      if (result.success) {
        setSubmitMessage({ type: 'success', text: 'Application submitted successfully!' })
        setApplicationForm({ preferredMoveInDate: '', numberOfOccupants: '', message: '' })
        
        // Refresh applications list
        const applications = getApplicationsByUserId(currentUser.id)
        setUserApplications(applications)

        // Close modal after delay
        setTimeout(() => {
          setShowApplicationModal(false)
          setSelectedProperty(null)
          // Remove query parameters from URL
          router.push('/dashboard/tenant', { scroll: false })
        }, 2000)
      } else {
        setSubmitMessage({ type: 'error', text: result.error || 'Failed to submit application' })
      }
    } catch (error) {
      setSubmitMessage({ type: 'error', text: 'An error occurred. Please try again.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  // Close application modal
  const handleCloseModal = () => {
    setShowApplicationModal(false)
    setSelectedProperty(null)
    setApplicationForm({ preferredMoveInDate: '', numberOfOccupants: '', message: '' })
    setSubmitMessage({ type: '', text: '' })
    // Remove query parameters from URL
    router.push('/dashboard/tenant', { scroll: false })
  }

  // Get properties
  const allProperties = getRentalProperties()
  const recommendedProperties = allProperties.slice(0, 6)
  const savedPropertiesList = allProperties.slice(2, 6)
  const recentlyViewed = allProperties.slice(4, 7)
  
  // Use actual user applications instead of hardcoded data
  const applications = userApplications.length > 0 
    ? userApplications.map(app => ({
        id: app.id,
        property: app.property,
        status: app.status,
        submittedDate: app.submittedDate,
        nextStep: app.nextStep
      }))
    : []
  
  // Stats data
  const stats = [
    { label: 'Avg rent in your area', value: 'KSh 850K/mo', trend: '+2.3%' },
    { label: 'New listings this week', value: '42', trend: '+15' },
    { label: 'Avg landlord response', value: '2.4 hours', trend: '↓ 0.5h' }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <TopBar isNavbarVisible={true} />
      <NavigationBar />
      
      <main className="pt-28 md:pt-32 pb-16">
        <div className="max-w-[95%] mx-auto px-4 sm:px-6">
          {/* Hero Overview Section */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <div className="bg-gradient-to-r from-[#93c15f] via-[#7ba84f] to-[#6c9a3d] rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
              {/* Animated Background Pattern */}
              <div className="absolute inset-0 opacity-20">
                <div className="absolute inset-0" style={{
                  backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)`,
                  backgroundSize: '40px 40px'
                }} />
              </div>
              
              <div className="relative z-10">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                  <div>
                    <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
                      Welcome back, {tenantName}!
                    </h1>
                    <p className="text-white/90 text-lg mb-6">
                      Your personalized rental journey continues here
                    </p>
                    
                    {/* Quick Stats */}
                    <div className="flex flex-wrap gap-4">
                      <div className="bg-white/20 backdrop-blur-sm rounded-xl px-4 py-3 border border-white/30">
                        <div className="text-white/80 text-sm">New Matches</div>
                        <div className="text-white text-2xl font-bold">{newMatches}</div>
                      </div>
                      <div className="bg-white/20 backdrop-blur-sm rounded-xl px-4 py-3 border border-white/30">
                        <div className="text-white/80 text-sm">Saved</div>
                        <div className="text-white text-2xl font-bold">{savedProperties}</div>
                      </div>
                      <div className="bg-white/20 backdrop-blur-sm rounded-xl px-4 py-3 border border-white/30">
                        <div className="text-white/80 text-sm">Upcoming Tours</div>
                        <div className="text-white text-2xl font-bold">{upcomingTours}</div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Quick Actions */}
                  <div className="flex flex-col gap-3">
                    <button
                      onClick={() => router.push('/for-rent')}
                      className="bg-white text-[#93c15f] px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-all shadow-lg hover:scale-105 flex items-center justify-center gap-2"
                    >
                      Browse All Properties
                      <ArrowRight size={20} />
                    </button>
                    <button
                      onClick={() => setActiveTab('applications')}
                      className="bg-white/20 backdrop-blur-sm text-white border border-white/30 px-6 py-3 rounded-xl font-semibold hover:bg-white/30 transition-all flex items-center justify-center gap-2"
                    >
                      View Applications
                      <CheckCircle2 size={20} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Search & Filters Panel */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            className="mb-8"
          >
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by location, price, or property type..."
                    className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#93c15f] focus:border-transparent"
                  />
                </div>
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="px-6 py-3 bg-gray-900 text-white rounded-xl font-semibold hover:bg-gray-800 transition-all flex items-center gap-2"
                >
                  <Filter size={20} />
                  Filters
                </button>
                <button
                  onClick={() => router.push('/for-rent')}
                  className="px-6 py-3 bg-[#93c15f] text-white rounded-xl font-semibold hover:bg-[#7ba84f] transition-all flex items-center gap-2"
                >
                  <Search size={20} />
                  Search
                </button>
              </div>
              
              {/* Filter Chips */}
              {showFilters && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="flex flex-wrap gap-2">
                    <button className="px-4 py-2 bg-[#93c15f]/10 text-[#93c15f] rounded-lg text-sm font-medium hover:bg-[#93c15f]/20 transition">
                      KSh 500K - 1M/mo
                    </button>
                    <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition">
                      2-3 Bedrooms
                    </button>
                    <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition">
                      Westlands
                    </button>
                    <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition">
                      Available Now
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          {/* Tabs Navigation */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            className="mb-6"
          >
            <div className="flex gap-4 border-b border-gray-200">
              {[
                { id: 'recommendations', label: 'Smart Recommendations', icon: Star },
                { id: 'saved', label: 'Saved Properties', icon: Heart },
                { id: 'applications', label: 'Applications & Tours', icon: Calendar },
                { id: 'recent', label: 'Recently Viewed', icon: Eye }
              ].map((tab) => {
                const IconComponent = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-3 font-semibold transition-all flex items-center gap-2 border-b-2 ${
                      activeTab === tab.id
                        ? 'border-[#93c15f] text-[#93c15f]'
                        : 'border-transparent text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <IconComponent size={18} />
                    <span className="hidden sm:inline">{tab.label}</span>
                    <span className="sm:hidden">{tab.label.split(' ')[0]}</span>
                  </button>
                )
              })}
            </div>
          </motion.div>

          {/* Content Sections */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid lg:grid-cols-3 gap-8"
          >
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Recommendations Section */}
              {activeTab === 'recommendations' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Properties You&apos;ll Love</h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    {recommendedProperties.map((property) => (
                      <PropertyCard
                        key={property.id}
                        property={property}
                        variant="recommended"
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Saved Properties */}
              {activeTab === 'saved' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Saved Properties</h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    {savedPropertiesList.map((property) => (
                      <PropertyCard
                        key={property.id}
                        property={property}
                        variant="saved"
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Applications & Tours */}
              {activeTab === 'applications' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Applications & Tours</h2>
                  <div className="space-y-4">
                    {applications.map((app) => (
                      <ApplicationCard key={app.id} application={app} />
                    ))}
                  </div>
                </div>
              )}

              {/* Recently Viewed */}
              {activeTab === 'recent' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Recently Viewed</h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    {recentlyViewed.map((property) => (
                      <PropertyCard
                        key={property.id}
                        property={property}
                        variant="recent"
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Market Insights */}
              <motion.div
                variants={itemVariants}
                className="bg-gradient-to-br from-[#718ba1] to-[#5a6f82] rounded-2xl p-6 text-white shadow-xl"
              >
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp size={24} />
                  <h3 className="text-xl font-bold">Market Insights</h3>
                </div>
                <div className="space-y-4">
                  {stats.map((stat, index) => (
                    <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                      <div className="text-white/80 text-sm mb-1">{stat.label}</div>
                      <div className="flex items-baseline justify-between">
                        <div className="text-2xl font-bold">{stat.value}</div>
                        <div className={`text-sm font-medium ${
                          stat.trend.startsWith('+') ? 'text-green-200' : 
                          stat.trend.startsWith('↓') ? 'text-blue-200' : 'text-white/80'
                        }`}>
                          {stat.trend}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Quick Actions */}
              <motion.div
                variants={itemVariants}
                className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <button
                    onClick={() => router.push('/for-rent')}
                    className="w-full px-4 py-3 bg-gray-50 hover:bg-[#93c15f]/10 rounded-xl text-left font-medium text-gray-700 hover:text-[#93c15f] transition-all flex items-center gap-3"
                  >
                    <Search size={20} />
                    Browse Properties
                  </button>
                  <button
                    className="w-full px-4 py-3 bg-gray-50 hover:bg-[#93c15f]/10 rounded-xl text-left font-medium text-gray-700 hover:text-[#93c15f] transition-all flex items-center gap-3"
                  >
                    <MessageCircle size={20} />
                    Chat with Agent
                  </button>
                  <button
                    className="w-full px-4 py-3 bg-gray-50 hover:bg-[#93c15f]/10 rounded-xl text-left font-medium text-gray-700 hover:text-[#93c15f] transition-all flex items-center gap-3"
                  >
                    <Calendar size={20} />
                    Schedule Tour
                  </button>
                  <button
                    className="w-full px-4 py-3 bg-gray-50 hover:bg-[#93c15f]/10 rounded-xl text-left font-medium text-gray-700 hover:text-[#93c15f] transition-all flex items-center gap-3"
                  >
                    <Bell size={20} />
                    Set Alerts
                  </button>
                </div>
              </motion.div>

              {/* Support Panel */}
              <motion.div
                variants={itemVariants}
                className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-4">Need Help?</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Our team is here to assist you with your rental journey
                </p>
                <button className="w-full px-4 py-3 bg-[#93c15f] text-white rounded-xl font-semibold hover:bg-[#7ba84f] transition-all flex items-center justify-center gap-2">
                  <Phone size={20} />
                  Contact Support
                </button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </main>

      {/* Application Modal */}
      <AnimatePresence>
        {showApplicationModal && selectedProperty && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={handleCloseModal}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              {/* Modal Header */}
              <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Apply to Rent</h2>
                  <p className="text-gray-600 text-sm mt-1">{selectedProperty.address}</p>
                </div>
                <button
                  onClick={handleCloseModal}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Property Summary */}
              <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
                <div className="flex gap-4">
                  <div className="relative w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
                    <img
                      src={selectedProperty.image}
                      alt={selectedProperty.address}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900 mb-1">{selectedProperty.title}</h3>
                    <p className="text-gray-600 text-sm mb-2">{selectedProperty.address}</p>
                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-1 text-gray-600">
                        <Bed size={16} className="text-[#718ba1]" />
                        <span>{selectedProperty.beds}</span>
                      </div>
                      <div className="flex items-center gap-1 text-gray-600">
                        <Bath size={16} className="text-[#718ba1]" />
                        <span>{selectedProperty.baths}</span>
                      </div>
                      <div className="flex items-center gap-1 text-gray-600">
                        <Square size={16} className="text-[#718ba1]" />
                        <span>{selectedProperty.sqft} sqft</span>
                      </div>
                    </div>
                    <div className="mt-2 text-xl font-bold text-[#718ba1]">
                      KSh {selectedProperty.price.toLocaleString()}{selectedProperty.period}
                    </div>
                  </div>
                </div>
              </div>

              {/* Application Form */}
              <form onSubmit={handleApplicationSubmit} className="px-6 py-6">
                {/* Success/Error Messages */}
                {submitMessage.text && (
                  <div
                    className={`mb-6 p-4 rounded-lg ${
                      submitMessage.type === 'success'
                        ? 'bg-green-50 border border-green-200 text-green-800'
                        : 'bg-red-50 border border-red-200 text-red-800'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {submitMessage.type === 'success' ? (
                        <CheckCircle2 size={20} />
                      ) : (
                        <X size={20} />
                      )}
                      <p className="font-medium">{submitMessage.text}</p>
                    </div>
                  </div>
                )}

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      Preferred Move-In Date <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                      <input
                        type="date"
                        required
                        value={applicationForm.preferredMoveInDate}
                        onChange={(e) =>
                          setApplicationForm({ ...applicationForm, preferredMoveInDate: e.target.value })
                        }
                        min={new Date().toISOString().split('T')[0]}
                        className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#93c15f] focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      Number of Occupants <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      required
                      min="1"
                      max="10"
                      value={applicationForm.numberOfOccupants}
                      onChange={(e) =>
                        setApplicationForm({ ...applicationForm, numberOfOccupants: e.target.value })
                      }
                      placeholder="How many people will be living here?"
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#93c15f] focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      Additional Message (Optional)
                    </label>
                    <textarea
                      rows={4}
                      value={applicationForm.message}
                      onChange={(e) =>
                        setApplicationForm({ ...applicationForm, message: e.target.value })
                      }
                      placeholder="Tell the landlord why you're interested in this property..."
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#93c15f] focus:border-transparent resize-none"
                    />
                  </div>

                  <div className="flex gap-4 pt-4 border-t border-gray-200">
                    <button
                      type="button"
                      onClick={handleCloseModal}
                      className="flex-1 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all"
                      disabled={isSubmitting}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 px-6 py-3 bg-[#93c15f] text-white rounded-xl font-semibold hover:bg-[#7ba84f] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          Submitting...
                        </>
                      ) : (
                        <>
                          <CheckCircle2 size={20} />
                          Submit Application
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// Property Card Component
const PropertyCard = ({ property, variant = 'default' }) => {
  const router = useRouter()
  const [isSaved, setIsSaved] = useState(variant === 'saved')

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all cursor-pointer group border border-gray-100"
      onClick={() => router.push(`/for-rent/${property.id}`)}
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={property.image}
          alt={property.address}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {property.featured && (
          <span className="absolute top-4 left-4 bg-gradient-to-r from-[#93c15f] to-[#7ba84f] text-white px-3 py-1.5 rounded-full text-xs font-semibold shadow-lg">
            Featured
          </span>
        )}
        
        {variant === 'recommended' && (
          <span className="absolute top-4 right-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white px-3 py-1.5 rounded-full text-xs font-semibold shadow-lg flex items-center gap-1">
            <Star size={12} className="fill-white" />
            Recommended
          </span>
        )}

        <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={(e) => {
              e.stopPropagation()
              setIsSaved(!isSaved)
            }}
            className="bg-white/95 backdrop-blur-sm hover:bg-white p-2.5 rounded-full transition-all shadow-lg"
          >
            <Heart size={18} className={isSaved ? "text-red-500 fill-red-500" : "text-gray-700"} />
          </button>
          <button
            onClick={(e) => e.stopPropagation()}
            className="bg-white/95 backdrop-blur-sm hover:bg-white p-2.5 rounded-full transition-all shadow-lg"
          >
            <Share2 size={18} className="text-gray-700" />
          </button>
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex items-baseline mb-2">
          <span className="text-2xl font-bold text-gray-900">KSh {property.price.toLocaleString()}</span>
          <span className="text-gray-500 ml-1 text-sm">{property.period}</span>
        </div>
        
        <p className="text-gray-700 font-medium mb-4 line-clamp-1">{property.address}</p>
        
        <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
          <div className="flex items-center gap-2 text-gray-600">
            <Bed size={18} className="text-[#718ba1]" />
            <span className="font-medium">{property.beds}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <Bath size={18} className="text-[#718ba1]" />
            <span className="font-medium">{property.baths}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <Square size={18} className="text-[#718ba1]" />
            <span className="font-medium">{property.sqft} sqft</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

// Application Card Component
const ApplicationCard = ({ application }) => {
  const router = useRouter()
  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800',
    approved: 'bg-green-100 text-green-800',
    rejected: 'bg-red-100 text-red-800'
  }

  return (
    <motion.div
      whileHover={{ x: 4 }}
      className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all"
    >
      <div className="flex flex-col md:flex-row gap-6">
        <div className="relative w-full md:w-32 h-32 rounded-xl overflow-hidden flex-shrink-0">
          <img
            src={application.property.image}
            alt={application.property.address}
            className="w-full h-full object-cover cursor-pointer"
            onClick={() => router.push(`/for-rent/${application.property.id}`)}
          />
        </div>
        
        <div className="flex-1">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-1">{application.property.address}</h3>
              <p className="text-gray-600 text-sm">
                Applied on {new Date(application.submittedDate).toLocaleDateString()}
              </p>
            </div>
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[application.status]}`}>
              {application.status.charAt(0).toUpperCase() + application.status.slice(1)}
            </span>
          </div>
          
          <div className="mb-4">
            <div className="text-sm text-gray-600 mb-2">Next Step:</div>
            <div className="text-gray-900 font-medium">{application.nextStep}</div>
          </div>
          
          <div className="flex gap-3">
            <button
              onClick={() => router.push(`/for-rent/${application.property.id}`)}
              className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium transition text-sm"
            >
              View Property
            </button>
            <button className="px-4 py-2 bg-[#93c15f] hover:bg-[#7ba84f] text-white rounded-lg font-medium transition text-sm flex items-center gap-2">
              <MessageCircle size={16} />
              Contact Agent
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

// Main component with Suspense boundary
export default function TenantDashboard() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#93c15f] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    }>
      <TenantDashboardContent />
    </Suspense>
  )
}