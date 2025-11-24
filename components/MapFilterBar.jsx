'use client'

import React, { useState } from 'react'
import { Search, ChevronDown, Filter, ArrowLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'

const MapFilterBar = ({ onSearchChange, onFilterChange }) => {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState('')
  const [showForSale, setShowForSale] = useState(false)
  const [showPropertyType, setShowPropertyType] = useState(false)
  const [showPrice, setShowPrice] = useState(false)
  const [showBedsBaths, setShowBedsBaths] = useState(false)

  const handleSearchChange = (e) => {
    const value = e.target.value
    setSearchTerm(value)
    if (onSearchChange) {
      onSearchChange(value)
    }
  }

  return (
    <div className="relative bg-gray-800/95 backdrop-blur-sm border-b border-gray-700 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 py-3 overflow-x-auto">
          {/* Back Button */}
          <button
            onClick={() => router.back()}
            className="flex-shrink-0 flex items-center gap-2 px-4 py-2 text-white hover:bg-gray-700 rounded-md transition-colors whitespace-nowrap"
            aria-label="Go back"
          >
            <ArrowLeft size={18} />
            <span className="hidden sm:inline">Back</span>
          </button>

          {/* Search Input */}
          <div className="flex-1 min-w-[200px] max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                value={searchTerm}
                onChange={handleSearchChange}
                placeholder="Enter an address, neighborhood, city, or ZIP code"
                className="w-full pl-10 pr-4 py-2 bg-gray-700 text-white placeholder-gray-400 rounded-md focus:outline-none focus:ring-2 focus:ring-[#93c15f]"
              />
            </div>
          </div>

          {/* Filter Dropdowns */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              onClick={() => setShowForSale(!showForSale)}
              className="flex items-center gap-2 px-4 py-2 bg-gray-700 text-white rounded-md hover:bg-gray-600 transition-colors whitespace-nowrap"
            >
              <span>For Rent</span>
              <ChevronDown size={16} />
            </button>

            <button
              onClick={() => setShowPropertyType(!showPropertyType)}
              className="flex items-center gap-2 px-4 py-2 bg-gray-700 text-white rounded-md hover:bg-gray-600 transition-colors whitespace-nowrap"
            >
              <span>Property Type</span>
              <ChevronDown size={16} />
            </button>

            <button
              onClick={() => setShowPrice(!showPrice)}
              className="flex items-center gap-2 px-4 py-2 bg-gray-700 text-white rounded-md hover:bg-gray-600 transition-colors whitespace-nowrap"
            >
              <span>Price</span>
              <ChevronDown size={16} />
            </button>

            <button
              onClick={() => setShowBedsBaths(!showBedsBaths)}
              className="flex items-center gap-2 px-4 py-2 bg-gray-700 text-white rounded-md hover:bg-gray-600 transition-colors whitespace-nowrap"
            >
              <span>Beds / Baths</span>
              <ChevronDown size={16} />
            </button>

            <button className="flex items-center gap-2 px-4 py-2 bg-gray-700 text-white rounded-md hover:bg-gray-600 transition-colors whitespace-nowrap">
              <Filter size={16} />
              <span>More Filter</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MapFilterBar

