'use client'

import React from 'react'
import { Mail, Phone } from 'lucide-react'

const ExclusiveAgents = () => {
  const companies = [
    {
      id: 1,
      name: 'Knight Frank',
      title: 'Property Consultants',
      logo: '/logos/knight-frank.jpeg',
      fallbackLogo: '/images/new-appartment.jpg',
      email: 'kenya@knightfrank.com',
      phone: '+254 20 222 0000'
    },
    {
      id: 2,
      name: 'Tysons Limited',
      title: 'Property Developers',
      logo: '/logos/TysonPM-Logo.png',
      fallbackLogo: '/images/aprtment.jpg',
      email: 'info@tysons.co.ke',
      phone: '+254 20 444 1000'
    },
    {
      id: 3,
      name: 'Coldwell Banker',
      title: 'Real Estate Services',
      logo: '/logos/Coldwell-Banker.png',
      fallbackLogo: '/images/new-appartment.jpg',
      email: 'info@coldwellbanker.co.ke',
      phone: '+254 20 444 2000'
    },
    {
      id: 4,
      name: 'Re/Max Kenya',
      title: 'Real Estate Network',
      logo: '/logos/Re-Max-Kenya.png',
      fallbackLogo: '/images/aprtment.jpg',
      email: 'info@remaxkenya.com',
      phone: '+254 20 444 3000'
    }
  ]

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-[95%] mx-auto px-2 sm:px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
          Our Exclusive Agents
        </h2>
        
        <div className="overflow-x-auto pb-4">
          <div className="flex gap-6 min-w-max md:min-w-0 md:grid md:grid-cols-2 lg:grid-cols-4">
            {companies.map((company) => (
              <div
                key={company.id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow min-w-[250px] md:min-w-0 text-center"
              >
                <div className="relative bg-white h-48 flex items-center justify-center p-8">
                  <img
                    src={company.logo}
                    alt={`${company.name} logo`}
                    className="max-w-full max-h-full object-contain"
                    onError={(e) => {
                      // Fallback to placeholder if logo doesn't exist
                      e.target.src = company.fallbackLogo;
                      e.target.className = "w-full h-full object-cover";
                    }}
                  />
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-1">{company.name}</h3>
                  <p className="text-[#93c15f] mb-4">{company.title}</p>
                  
                  <div className="space-y-2">
                    <a
                      href={`mailto:${company.email}`}
                      className="flex items-center justify-center gap-2 text-gray-600 hover:text-[#93c15f] transition-colors text-sm"
                    >
                      <Mail size={16} />
                      <span className="text-xs">{company.email}</span>
                    </a>
                    <a
                      href={`tel:${company.phone}`}
                      className="flex items-center justify-center gap-2 text-gray-600 hover:text-[#93c15f] transition-colors text-sm"
                    >
                      <Phone size={16} />
                      <span>{company.phone}</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ExclusiveAgents

