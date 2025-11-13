'use client'

import React from 'react'

const BrandLogos = () => {
  const brands = [
    { name: 'HassConsult', logo: 'HassConsult' },
    { name: 'Knight Frank', logo: 'Knight Frank' },
    { name: 'Tysons', logo: 'Tysons' },
    { name: 'Coldwell Banker', logo: 'Coldwell Banker' },
    { name: 'Re/Max', logo: 'Re/Max' },
    { name: 'Century 21', logo: 'Century 21' }
  ]

  return (
    <section className="py-12 bg-white border-y border-gray-200">
      <div className="max-w-[95%] mx-auto px-2 sm:px-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
          {brands.map((brand, index) => (
            <div
              key={index}
              className="flex items-center justify-center grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100"
            >
              <div className="text-2xl font-bold text-gray-400 hover:text-gray-600 transition-colors">
                {brand.logo}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default BrandLogos

