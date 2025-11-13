'use client'

import React, { useState, useEffect } from 'react'
import { Heart, Share2, GitCompare, Bed, Bath, Square, ChevronLeft, ChevronRight } from 'lucide-react'

const FeaturedListings = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  const listings = [
    {
      id: 1,
      image: '/images/aprtment.jpg',
      price: 'KSh 250,000',
      period: '/ mo',
      address: '123 Luxury Street, Nairobi',
      beds: 3,
      baths: 2,
      sqft: '2,500',
      featured: true
    },
    {
      id: 2,
      image: '/images/new-appartment.jpg',
      price: 'KSh 180,000',
      period: '/ mo',
      address: '456 Modern Avenue, Westlands',
      beds: 2,
      baths: 2,
      sqft: '1,800',
      featured: true
    },
    {
      id: 3,
      image: '/images/aprtment.jpg',
      price: 'KSh 350,000',
      period: '/ mo',
      address: '789 Premium Road, Runda',
      beds: 4,
      baths: 3,
      sqft: '3,200',
      featured: true
    },
    {
      id: 4,
      image: '/images/new-appartment.jpg',
      price: 'KSh 120,000',
      period: '/ mo',
      address: '321 Executive Lane, Kilimani',
      beds: 2,
      baths: 1,
      sqft: '1,500',
      featured: true
    },
    {
      id: 5,
      image: '/images/aprtment.jpg',
      price: 'KSh 280,000',
      period: '/ mo',
      address: '555 Parkview Estate, Karen',
      beds: 3,
      baths: 2,
      sqft: '2,800',
      featured: true
    },
    {
      id: 6,
      image: '/images/new-appartment.jpg',
      price: 'KSh 200,000',
      period: '/ mo',
      address: '789 Riverside Drive, Lavington',
      beds: 2,
      baths: 2,
      sqft: '2,000',
      featured: true
    },
    {
      id: 7,
      image: '/images/aprtment.jpg',
      price: 'KSh 420,000',
      period: '/ mo',
      address: '234 Golf Course Road, Muthaiga',
      beds: 5,
      baths: 4,
      sqft: '4,500',
      featured: true
    },
    {
      id: 8,
      image: '/images/new-appartment.jpg',
      price: 'KSh 150,000',
      period: '/ mo',
      address: '678 Business Park, Upper Hill',
      beds: 2,
      baths: 1,
      sqft: '1,600',
      featured: true
    }
  ]

  const itemsPerView = 4
  const cardWidth = 100 / itemsPerView // Percentage width per card
  const gapWidth = 1.5 // Gap in percentage (24px gap / container width)
  const slideDistance = cardWidth + gapWidth
  const maxIndex = Math.max(0, listings.length - itemsPerView)

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1))
    }, 4000) // Auto-slide every 4 seconds

    return () => clearInterval(interval)
  }, [isAutoPlaying, maxIndex])

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1))
    setIsAutoPlaying(false)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1))
    setIsAutoPlaying(false)
  }

  return (
    <section className="py-16 bg-white">
      <div className="max-w-[95%] mx-auto px-2 sm:px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
          Discover Our Featured Listings
        </h2>
        
        <div className="relative">
          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg rounded-full p-2 hover:bg-[#93c15f] hover:text-white transition-colors"
            aria-label="Previous listings"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg rounded-full p-2 hover:bg-[#93c15f] hover:text-white transition-colors"
            aria-label="Next listings"
          >
            <ChevronRight size={24} />
          </button>

          {/* Carousel Container */}
          <div className="overflow-hidden px-10">
            <div
              className="flex gap-6 transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(-${currentIndex * slideDistance}%)`
              }}
            >
              {listings.map((listing) => (
                <div
                  key={listing.id}
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow flex-shrink-0"
                  style={{ width: `${cardWidth}%` }}
                >
                <div className="relative">
                  <img
                    src={listing.image}
                    alt={listing.address}
                    className="w-full h-48 object-cover"
                  />
                  {listing.featured && (
                    <span className="absolute top-4 left-4 bg-[#93c15f] text-white px-3 py-1 rounded-full text-xs font-semibold">
                      Featured
                    </span>
                  )}
                  <div className="absolute top-4 right-4 flex gap-2">
                    <button className="bg-white/90 hover:bg-white p-2 rounded-full transition-colors">
                      <Heart size={18} className="text-gray-700" />
                    </button>
                    <button className="bg-white/90 hover:bg-white p-2 rounded-full transition-colors">
                      <Share2 size={18} className="text-gray-700" />
                    </button>
                    <button className="bg-white/90 hover:bg-white p-2 rounded-full transition-colors">
                      <GitCompare size={18} className="text-gray-700" />
                    </button>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-baseline mb-2">
                    <span className="text-2xl font-bold text-gray-900">{listing.price}</span>
                    <span className="text-gray-600 ml-1">{listing.period}</span>
                  </div>
                  
                  <p className="text-gray-600 mb-4">{listing.address}</p>
                  
                  <div className="flex items-center gap-4 text-gray-600 text-sm">
                    <div className="flex items-center gap-1">
                      <Bed size={16} />
                      <span>{listing.beds}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Bath size={16} />
                      <span>{listing.baths}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Square size={16} />
                      <span>{listing.sqft} sqft</span>
                    </div>
                  </div>
                </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: maxIndex + 1 }).map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setCurrentIndex(index)
                  setIsAutoPlaying(false)
                }}
                className={`h-2 rounded-full transition-all ${
                  currentIndex === index
                    ? 'bg-[#93c15f] w-8'
                    : 'bg-gray-300 w-2 hover:bg-gray-400'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default FeaturedListings

