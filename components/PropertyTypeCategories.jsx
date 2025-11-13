'use client'

import React from 'react'
import { Home, Building2, Building, House, Warehouse } from 'lucide-react'

const PropertyTypeCategories = () => {
  const categories = [
    {
      icon: Home,
      label: 'Apartments',
      count: '12,345',
      color: 'bg-[#93c15f]/10 text-[#93c15f]'
    },
    {
      icon: Building2,
      label: 'Offices',
      count: '8,234',
      color: 'bg-[#718ba1]/10 text-[#718ba1]'
    },
    {
      icon: Building,
      label: 'Villas',
      count: '5,678',
      color: 'bg-[#93c15f]/10 text-[#93c15f]'
    },
    {
      icon: House,
      label: 'Townhome',
      count: '3,456',
      color: 'bg-[#718ba1]/10 text-[#718ba1]'
    },
    {
      icon: Warehouse,
      label: 'Bungalow',
      count: '2,345',
      color: 'bg-[#93c15f]/10 text-[#93c15f]'
    }
  ]

  return (
    <section className="py-8 bg-white">
      <div className="max-w-[95%] mx-auto px-2 sm:px-4">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {categories.map((category, index) => {
            const IconComponent = category.icon
            return (
              <div
                key={index}
                className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition-shadow cursor-pointer border border-gray-100"
              >
                <div className={`${category.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <IconComponent size={32} />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">{category.label}</h3>
                <p className="text-gray-600 text-sm">{category.count} Properties</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default PropertyTypeCategories

