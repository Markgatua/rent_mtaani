'use client'

import React from 'react'
import { useRouter } from 'next/navigation'
import { Bed, Bath, Square, MapPin, ArrowRight } from 'lucide-react'
import { getSaleProperties } from '@/data/properties'

const ForSalePreview = () => {
  const router = useRouter()

  // Get sale properties from shared data
  const saleProperties = getSaleProperties().slice(0, 4).map(property => ({
    id: property.id,
    title: property.title,
    location: property.location,
    price: property.price,
    beds: property.beds,
    baths: property.baths,
    area: property.area,
    image: property.image,
    availability: property.availability
  }))

  const handleViewMore = () => {
    router.push('/for-sale')
  }

  const formatPrice = (price) => {
    if (price >= 1000000) {
      return `KSh ${(price / 1000000).toFixed(1)}M`
    }
    return `KSh ${price.toLocaleString()}`
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-[95%] mx-auto px-2 sm:px-4">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Properties for Sale
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {saleProperties.map((property) => (
            <div
              key={property.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow cursor-pointer"
              onClick={() => router.push(`/for-sale/${property.id}`)}
            >
              <div className="relative">
                <img
                  src={property.image}
                  alt={property.title}
                  className="w-full h-48 object-cover"
                />
                {property.availability === 'available_soon' && (
                  <span className="absolute top-4 left-4 bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                    Available Soon
                  </span>
                )}
                {property.availability === 'available' && (
                  <span className="absolute top-4 left-4 bg-[#93c15f] text-white px-3 py-1 rounded-full text-xs font-semibold">
                    Available
                  </span>
                )}
              </div>
              
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{property.title}</h3>
                
                <div className="flex items-center text-gray-600 mb-3">
                  <MapPin size={16} className="mr-1" />
                  <span className="text-sm">{property.location}</span>
                </div>
                
                <div className="flex items-baseline mb-4">
                  <span className="text-2xl font-bold text-gray-900">{formatPrice(property.price)}</span>
                </div>
                
                <div className="flex items-center gap-4 text-gray-600 text-sm">
                  <div className="flex items-center gap-1">
                    <Bed size={16} />
                    <span>{property.beds}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Bath size={16} />
                    <span>{property.baths}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Square size={16} />
                    <span>{property.area} sqft</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button
            onClick={handleViewMore}
            className="inline-flex items-center gap-2 bg-[#93c15f] hover:bg-[#7ba84f] text-white font-semibold px-8 py-3 rounded-lg transition-colors"
          >
            View More Properties for Sale
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </section>
  )
}

export default ForSalePreview

