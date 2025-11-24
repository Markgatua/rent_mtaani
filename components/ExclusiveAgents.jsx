'use client'

import React from 'react'
import { useRouter } from 'next/navigation'

const ExclusiveAgents = () => {
  const router = useRouter()
  
  const companies = [
    {
      id: 1,
      name: 'Knight Frank',
      logo: '/logos/knight-frank.jpeg',
      fallbackLogo: '/images/new-appartment.jpg',
    },
    {
      id: 2,
      name: 'Tysons Limited',
      logo: '/logos/TysonPM-Logo.png',
      fallbackLogo: '/images/aprtment.jpg',
    },
    {
      id: 3,
      name: 'Coldwell Banker',
      logo: '/logos/Coldwell-Banker.png',
      fallbackLogo: '/images/new-appartment.jpg',
    },
    {
      id: 4,
      name: 'Re/Max Kenya',
      logo: '/logos/Re-Max-Kenya.png',
      fallbackLogo: '/images/aprtment.jpg',
    }
  ]

  const handleAgentClick = (agentId) => {
    router.push(`/agent/${agentId}`)
  }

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
                onClick={() => handleAgentClick(company.id)}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 min-w-[200px] md:min-w-0 text-center cursor-pointer transform hover:scale-105"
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
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ExclusiveAgents

