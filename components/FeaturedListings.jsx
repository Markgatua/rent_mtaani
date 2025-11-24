'use client'

import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Heart, Share2, GitCompare, Bed, Bath, Square, ChevronLeft, ChevronRight } from 'lucide-react'
import { getFeaturedProperties, getPropertyById } from '@/data/properties'

const FeaturedListings = () => {
  const router = useRouter()
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const [favorites, setFavorites] = useState(new Set())
  const [shareMessage, setShareMessage] = useState('')
  const [isTransitioning, setIsTransitioning] = useState(true)
  const [cardWidth, setCardWidth] = useState('calc((100% - 80px - 72px) / 4)')
  const [slideDistance, setSlideDistance] = useState(0)
  const carouselRef = React.useRef(null)
  const containerRef = React.useRef(null)

  // Get featured properties from shared data and format for carousel
  // Filter to only show rental properties (commented out sale properties)
  const listings = getFeaturedProperties()
    .filter(property => property.category === 'rent') // Only show rental properties
    .map(property => ({
      id: property.id,
      image: property.image,
      price: `KSh ${property.price.toLocaleString()}${property.period}`, // Only rentals now, so always use rent format
      period: property.period,
      address: property.address,
      beds: property.beds,
      baths: property.baths,
      sqft: property.sqft,
      featured: property.featured,
      category: property.category
    }))

  const itemsPerView = 4
  const gap = 24 // Gap in pixels
  const containerPadding = 80 // Total horizontal padding (40px each side)
  
  // Create infinite loop by duplicating items
  const duplicatedListings = [...listings, ...listings, ...listings]
  const totalItems = listings.length
  const startOffset = totalItems // Start at the first set of duplicated items
  
  // Initialize at the middle set (startOffset)
  const [actualIndex, setActualIndex] = useState(startOffset)

  // Calculate card width and slide distance
  useEffect(() => {
    const calculateDimensions = () => {
      if (!containerRef.current) return
      const containerWidth = containerRef.current.offsetWidth - containerPadding
      const calculatedCardWidth = (containerWidth - (gap * (itemsPerView - 1))) / itemsPerView
      setCardWidth(`${calculatedCardWidth}px`)
      setSlideDistance(calculatedCardWidth + gap)
    }

    // Initial calculation
    const timer = setTimeout(calculateDimensions, 100)
    window.addEventListener('resize', calculateDimensions)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('resize', calculateDimensions)
    }
  }, [])

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setActualIndex((prev) => {
        const next = prev + 1
        // If we've reached the end of the duplicated items, jump to start
        if (next >= startOffset + totalItems) {
          setTimeout(() => {
            setIsTransitioning(false)
            setActualIndex(startOffset)
            setTimeout(() => setIsTransitioning(true), 50)
          }, 500)
          return next
        }
        return next
      })
    }, 4000) // Auto-slide every 4 seconds

    return () => clearInterval(interval)
  }, [isAutoPlaying, startOffset, totalItems])

  // Handle seamless loop when reaching boundaries
  useEffect(() => {
    if (actualIndex >= startOffset + totalItems) {
      // Reached end, jump to start without animation
      setTimeout(() => {
        setIsTransitioning(false)
        setActualIndex(startOffset)
        setTimeout(() => setIsTransitioning(true), 50)
      }, 500)
    } else if (actualIndex < startOffset) {
      // Reached beginning, jump to end without animation
      setTimeout(() => {
        setIsTransitioning(false)
        setActualIndex(startOffset + totalItems - 1)
        setTimeout(() => setIsTransitioning(true), 50)
      }, 500)
    }
  }, [actualIndex, startOffset, totalItems])

  const nextSlide = () => {
    setIsAutoPlaying(false)
    setActualIndex((prev) => prev + 1)
  }

  const prevSlide = () => {
    setIsAutoPlaying(false)
    setActualIndex((prev) => prev - 1)
  }

  const toggleFavorite = (listingId) => {
    setFavorites((prev) => {
      const newFavorites = new Set(prev)
      if (newFavorites.has(listingId)) {
        newFavorites.delete(listingId)
      } else {
        newFavorites.add(listingId)
      }
      return newFavorites
    })
  }

  const handleShare = async (listing) => {
    const property = getPropertyById(listing.id)
    const route = '/for-rent' // Only rentals now, so always use /for-rent
    const shareData = {
      title: property ? property.title : `Property at ${listing.address}`,
      text: `Check out this property: ${listing.address} - ${listing.price}${listing.period || ''}`,
      url: typeof window !== 'undefined' ? `${window.location.origin}${route}/${listing.id}` : ''
    }

    try {
      if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
        await navigator.share(shareData)
        setShareMessage('Shared successfully!')
        setTimeout(() => setShareMessage(''), 2000)
      } else {
        // Fallback: Copy to clipboard
        const textToCopy = `${shareData.title}\n${shareData.text}\n${shareData.url}`
        await navigator.clipboard.writeText(textToCopy)
        setShareMessage('Link copied to clipboard!')
        setTimeout(() => setShareMessage(''), 2000)
      }
    } catch (error) {
      if (error.name !== 'AbortError') {
        // Fallback: Copy to clipboard
        const textToCopy = `${shareData.title}\n${shareData.text}\n${shareData.url}`
        await navigator.clipboard.writeText(textToCopy)
        setShareMessage('Link copied to clipboard!')
        setTimeout(() => setShareMessage(''), 2000)
      }
    }
  }

  const handleRepost = async (listing) => {
    const property = getPropertyById(listing.id)
    const route = '/for-rent' // Only rentals now, so always use /for-rent
    const shareText = `Reposting: ${listing.address} - ${listing.price}${listing.period || ''}`
    const url = typeof window !== 'undefined' ? `${window.location.origin}${route}/${listing.id}` : ''
    
    // Open share dialog with repost context
    const shareData = {
      title: `Repost: ${listing.address}`,
      text: shareText,
      url: url
    }

    try {
      if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
        await navigator.share(shareData)
        setShareMessage('Reposted successfully!')
        setTimeout(() => setShareMessage(''), 2000)
      } else {
        // Fallback: Copy to clipboard
        const textToCopy = `${shareText}\n${url}`
        await navigator.clipboard.writeText(textToCopy)
        setShareMessage('Repost link copied!')
        setTimeout(() => setShareMessage(''), 2000)
      }
    } catch (error) {
      if (error.name !== 'AbortError') {
        const textToCopy = `${shareText}\n${url}`
        await navigator.clipboard.writeText(textToCopy)
        setShareMessage('Repost link copied!')
        setTimeout(() => setShareMessage(''), 2000)
      }
    }
  }

  return (
    <section className="pt-16 pb-24 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-[95%] mx-auto px-2 sm:px-4">
        {shareMessage && (
          <div className="fixed top-20 right-4 bg-[#93c15f] text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-fade-in">
            {shareMessage}
          </div>
        )}
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-left mb-3 text-gray-900">
            Discover Our Featured Listings
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-[#93c15f] to-[#718ba1] rounded-full"></div>
        </div>
        
        <div className="relative">
          {/* Navigation Arrows - Modern Design */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-white/95 backdrop-blur-sm shadow-xl rounded-full p-3 hover:bg-[#93c15f] hover:text-white transition-all duration-300 hover:scale-110 border border-gray-100"
            aria-label="Previous listings"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-white/95 backdrop-blur-sm shadow-xl rounded-full p-3 hover:bg-[#93c15f] hover:text-white transition-all duration-300 hover:scale-110 border border-gray-100"
            aria-label="Next listings"
          >
            <ChevronRight size={24} />
          </button>

          {/* Carousel Container */}
          <div ref={containerRef} className="overflow-hidden px-12 pb-8">
            <div
              ref={carouselRef}
              className="flex"
              style={{
                transform: `translateX(-${actualIndex * slideDistance}px)`,
                transition: isTransitioning ? 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)' : 'none',
                gap: `${gap}px`
              }}
            >
              {duplicatedListings.map((listing, index) => {
                const route = '/for-rent'
                return (
                <div
                  key={`${listing.id}-${index}`}
                  onClick={() => router.push(`${route}/${listing.id}`)}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 shrink-0 cursor-pointer group transform hover:-translate-y-2 border border-gray-100"
                  style={{ width: cardWidth, minWidth: cardWidth }}
                >
                <div className="relative overflow-hidden">
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={listing.image}
                      alt={listing.address}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  {listing.featured && (
                    <span className="absolute top-4 left-4 bg-gradient-to-r from-[#93c15f] to-[#7ba84f] text-white px-4 py-1.5 rounded-full text-xs font-semibold shadow-lg">
                      Featured
                    </span>
                  )}
                  <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation()
                        toggleFavorite(listing.id)
                      }}
                      className="bg-white/95 backdrop-blur-sm hover:bg-white p-2.5 rounded-full transition-all duration-300 hover:scale-110 shadow-lg"
                      aria-label="Add to favorites"
                    >
                      <Heart 
                        size={18} 
                        className={favorites.has(listing.id) ? "text-red-500 fill-red-500" : "text-gray-700"} 
                      />
                    </button>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation()
                        handleShare(listing)
                      }}
                      className="bg-white/95 backdrop-blur-sm hover:bg-white p-2.5 rounded-full transition-all duration-300 hover:scale-110 shadow-lg"
                      aria-label="Share property"
                    >
                      <Share2 size={18} className="text-gray-700" />
                    </button>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation()
                        handleRepost(listing)
                      }}
                      className="bg-white/95 backdrop-blur-sm hover:bg-white p-2.5 rounded-full transition-all duration-300 hover:scale-110 shadow-lg"
                      aria-label="Repost property"
                    >
                      <GitCompare size={18} className="text-gray-700" />
                    </button>
                  </div>
                </div>
                
                <div className="p-6 bg-white">
                  <div className="flex items-baseline mb-3">
                    <span className="text-2xl font-bold text-gray-900">{listing.price}</span>
                    <span className="text-gray-500 ml-1 text-sm">{listing.period}</span>
                  </div>
                  
                  <p className="text-gray-600 mb-5 font-medium line-clamp-2">{listing.address}</p>
                  
                  <div className="flex items-center gap-6 pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Bed size={18} className="text-[#718ba1]" />
                      <span className="font-medium">{listing.beds}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Bath size={18} className="text-[#718ba1]" />
                      <span className="font-medium">{listing.baths}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Square size={18} className="text-[#718ba1]" />
                      <span className="font-medium">{listing.sqft} sqft</span>
                    </div>
                  </div>
                </div>
                </div>
                )
              })}
            </div>
          </div>

          {/* Dots Indicator - Modern Design */}
          <div className="flex justify-center gap-2 mt-10">
            {listings.map((_, index) => {
              const displayIndex = ((actualIndex - startOffset) % totalItems + totalItems) % totalItems
              return (
                <button
                  key={index}
                  onClick={() => {
                    setIsAutoPlaying(false)
                    setActualIndex(startOffset + index)
                  }}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    displayIndex === index
                      ? 'bg-gradient-to-r from-[#93c15f] to-[#7ba84f] w-10 shadow-lg'
                      : 'bg-gray-300 w-2.5 hover:bg-gray-400 hover:w-6'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default FeaturedListings

