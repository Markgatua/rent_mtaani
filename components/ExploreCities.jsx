'use client'

import React from 'react'
import { useRouter } from 'next/navigation'
import { MapPin } from 'lucide-react'

const ExploreCities = () => {
  const router = useRouter()
  
  const cities = [
    {
      name: 'Nairobi',
      slug: 'nairobi',
      properties: '1,234',
      image: '/nai.webp'
    },
    {
      name: 'Mombasa',
      slug: 'mombasa',
      properties: '856',
      image: '/nai2.jpg'
    },
    {
      name: 'Kisumu',
      slug: 'kisumu',
      properties: '642',
      image: '/nai.webp'
    },
    {
      name: 'Nakuru',
      slug: 'nakuru',
      properties: '523',
      image: '/nai2.jpg'
    }
  ]

  const handleCityClick = (city) => {
    router.push(`/explore/${city.slug}`)
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-[95%] mx-auto px-2 sm:px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
          Explore Cities
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cities.map((city, index) => (
            <div
              key={index}
              onClick={() => handleCityClick(city)}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow cursor-pointer group"
            >
              <div className="relative h-48 bg-gray-200">
                <img
                  src={city.image}
                  alt={city.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
                    <MapPin className="text-white" size={24} />
                  </div>
                </div>
              </div>
              
              <div className="p-6 text-center">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{city.name}</h3>
                <p className="text-gray-600">{city.properties} Properties</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ExploreCities

