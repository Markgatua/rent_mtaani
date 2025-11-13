'use client'

import React from 'react'
import { Phone, Mail, MapPin } from 'lucide-react'

const TopBar = () => {
  return (
    <div className="bg-[#93c15f] text-white py-2 fixed top-0 z-40 w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center text-sm">
          {/* Left side - Contact info */}
          <div className="flex items-center space-x-6">
            <div className="flex items-center">
              <Phone className="h-4 w-4 mr-2" />
              <span>+254 711 098 765</span>
            </div>
            <div className="flex items-center">
              <Mail className="h-4 w-4 mr-2" />
              <span>info@rentmtaani.com</span>
            </div>
          </div>

          {/* Right side - Location */}
          <div className="flex items-center">
            <MapPin className="h-4 w-4 mr-2" />
            <span>Nairobi, Kenya</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TopBar
