'use client'

import React, { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { X, RotateCcw, Search } from 'lucide-react'

const AdvancedFilterModal = ({ isOpen, onClose, onSearch }) => {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    return () => setMounted(false)
  }, [])

  const [filters, setFilters] = useState({
    priceMin: '',
    priceMax: '',
    type: '',
    propertyId: '',
    bedrooms: 'any',
    bathrooms: 'any',
    location: '',
    sqftMin: '',
    sqftMax: '',
    amenities: []
  })

  const amenities = [
    'Attic',
    'Basketball court',
    'Air Conditioning',
    'Lawn',
    'TV Cable',
    'Dryer',
    'Outdoor Shower',
    'Washer',
    'Lake view',
    'Wine cellar',
    'Front yard',
    'Refrigerator'
  ]

  const handleAmenityChange = (amenity) => {
    setFilters(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity]
    }))
  }

  const handleReset = () => {
    setFilters({
      priceMin: '',
      priceMax: '',
      type: '',
      propertyId: '',
      bedrooms: 'any',
      bathrooms: 'any',
      location: '',
      sqftMin: '',
      sqftMax: '',
      amenities: []
    })
  }

  const handleSearch = () => {
    onSearch(filters)
    onClose()
  }

  if (!isOpen || !mounted) return null

  const modalContent = (
    <div 
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-sm"
      onClick={onClose}
      style={{ zIndex: 9999 }}
    >
      <div 
        className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto m-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 sticky top-0 bg-white z-10">
          <h2 className="text-2xl font-bold text-gray-900">More Filter</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Price Range */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Price Range</h3>
            <div className="flex items-center gap-4">
              <div className="flex-1 relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">KSh</span>
                <input
                  type="text"
                  placeholder="Min"
                  value={filters.priceMin}
                  onChange={(e) => setFilters(prev => ({ ...prev, priceMin: e.target.value }))}
                  className="w-full pl-12 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#93c15f]"
                />
              </div>
              <span className="text-gray-500">-</span>
              <div className="flex-1 relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">KSh</span>
                <input
                  type="text"
                  placeholder="Max"
                  value={filters.priceMax}
                  onChange={(e) => setFilters(prev => ({ ...prev, priceMax: e.target.value }))}
                  className="w-full pl-12 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#93c15f]"
                />
              </div>
            </div>
            {/* Simple slider representation */}
            <div className="mt-4 relative h-2 bg-gray-200 rounded-full">
              <div className="absolute left-0 top-0 h-full bg-[#93c15f] rounded-full" style={{ width: '30%' }}></div>
              <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-4 h-4 bg-white border-2 border-[#93c15f] rounded-full cursor-pointer"></div>
              <div className="absolute left-[30%] top-1/2 transform -translate-y-1/2 w-4 h-4 bg-white border-2 border-[#93c15f] rounded-full cursor-pointer"></div>
            </div>
          </div>

          {/* Type */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Type</h3>
            <select
              value={filters.type}
              onChange={(e) => setFilters(prev => ({ ...prev, type: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#93c15f]"
            >
              <option value="">Select Type</option>
              <option value="bungalow">Bungalow</option>
              <option value="apartment">Apartment</option>
              <option value="house">House</option>
              <option value="villa">Villa</option>
              <option value="office">Office</option>
            </select>
          </div>

          {/* Property ID */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Property ID</h3>
            <input
              type="text"
              placeholder="Enter Property ID"
              value={filters.propertyId}
              onChange={(e) => setFilters(prev => ({ ...prev, propertyId: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#93c15f]"
            />
          </div>

          {/* Bedrooms */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Bedrooms</h3>
            <div className="flex flex-wrap gap-2">
              {['any', '1+', '2+', '3+', '4+', '5+'].map((option) => (
                <button
                  key={option}
                  onClick={() => setFilters(prev => ({ ...prev, bedrooms: option }))}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    filters.bedrooms === option
                      ? 'bg-gray-900 text-white border-2 border-gray-900'
                      : 'bg-white text-gray-700 border-2 border-gray-300 hover:border-gray-400'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          {/* Bathrooms */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Bathrooms</h3>
            <div className="flex flex-wrap gap-2">
              {['any', '1+', '2+', '3+', '4+', '5+'].map((option) => (
                <button
                  key={option}
                  onClick={() => setFilters(prev => ({ ...prev, bathrooms: option }))}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    filters.bathrooms === option
                      ? 'bg-gray-900 text-white border-2 border-gray-900'
                      : 'bg-white text-gray-700 border-2 border-gray-300 hover:border-gray-400'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          {/* Location */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Location</h3>
            <select
              value={filters.location}
              onChange={(e) => setFilters(prev => ({ ...prev, location: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#93c15f]"
            >
              <option value="">All Cities</option>
              <option value="nairobi">Nairobi</option>
              <option value="mombasa">Mombasa</option>
              <option value="kisumu">Kisumu</option>
              <option value="nakuru">Nakuru</option>
            </select>
          </div>

          {/* Square Feet */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Square Feet</h3>
            <div className="flex items-center gap-4">
              <input
                type="text"
                placeholder="Min."
                value={filters.sqftMin}
                onChange={(e) => setFilters(prev => ({ ...prev, sqftMin: e.target.value }))}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#93c15f]"
              />
              <span className="text-gray-500">-</span>
              <input
                type="text"
                placeholder="Max"
                value={filters.sqftMax}
                onChange={(e) => setFilters(prev => ({ ...prev, sqftMax: e.target.value }))}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#93c15f]"
              />
            </div>
          </div>

          {/* Amenities */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Amenities</h3>
            <div className="grid grid-cols-3 gap-4">
              {amenities.map((amenity) => (
                <label
                  key={amenity}
                  className="flex items-center gap-2 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={filters.amenities.includes(amenity)}
                    onChange={() => handleAmenityChange(amenity)}
                    className="w-4 h-4 text-[#93c15f] border-gray-300 rounded focus:ring-[#93c15f]"
                  />
                  <span className="text-gray-700">{amenity}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-gray-200 sticky bottom-0 bg-white">
          <button
            onClick={handleReset}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <RotateCcw size={18} />
            <span>Reset all filters</span>
          </button>
          <button
            onClick={handleSearch}
            className="flex items-center gap-2 bg-[#93c15f] hover:bg-[#7ba84f] text-white px-6 py-3 rounded-lg font-semibold transition-colors"
          >
            <Search size={18} />
            <span>Search</span>
          </button>
        </div>
      </div>
    </div>
  )

  return createPortal(modalContent, document.body)
}

export default AdvancedFilterModal

