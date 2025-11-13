'use client'

import React from 'react'
import { Home, TrendingUp, Handshake, ArrowRight } from 'lucide-react'

const ServiceHelp = () => {
  const services = [
    {
      icon: Home,
      title: 'Buy a property',
      description: 'Find your perfect home from our extensive collection of verified properties.',
      buttonText: 'Find a Home',
      color: 'bg-[#93c15f]/10 text-[#93c15f]',
      buttonColor: 'bg-[#93c15f] hover:bg-[#7ba84f]'
    },
    {
      icon: TrendingUp,
      title: 'Sell a property',
      description: 'List your property and reach thousands of potential buyers quickly.',
      buttonText: 'Place an Ad',
      color: 'bg-[#718ba1]/10 text-[#718ba1]',
      buttonColor: 'bg-[#93c15f] hover:bg-[#7ba84f]'
    },
    {
      icon: Handshake,
      title: 'Rent a property',
      description: 'Connect with reliable tenants and manage your rental properties efficiently.',
      buttonText: 'Find a Tenant',
      color: 'bg-[#93c15f]/10 text-[#93c15f]',
      buttonColor: 'bg-[#93c15f] hover:bg-[#7ba84f]'
    }
  ]

  return (
    <section className="py-16 bg-white">
      <div className="max-w-[95%] mx-auto px-2 sm:px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
          See How Rent Mtaani Can Help
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon
            return (
              <div
                key={index}
                className="bg-white rounded-lg shadow-md p-8 text-center hover:shadow-xl transition-shadow border border-gray-100"
              >
                <div className={`${service.color} w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6`}>
                  <IconComponent size={40} />
                </div>
                
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">{service.title}</h3>
                
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>
                
                <button
                  className={`${service.buttonColor} text-white px-6 py-3 rounded-lg font-semibold transition-colors inline-flex items-center gap-2`}
                >
                  {service.buttonText}
                  <ArrowRight size={18} />
                </button>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default ServiceHelp

