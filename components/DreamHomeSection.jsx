'use client'

import React from 'react'
import { Play, ArrowRight } from 'lucide-react'

const DreamHomeSection = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-[95%] mx-auto px-2 sm:px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Image with Video Overlay */}
          <div className="relative">
            <div className="relative rounded-lg overflow-hidden shadow-2xl">
              <img
                src="/images/new-appartment.jpg"
                alt="Dream Home"
                className="w-full h-[500px] object-cover"
              />
              
              {/* Video Play Button Overlay */}
              <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                <button className="bg-white/90 hover:bg-white rounded-full p-6 transition-all transform hover:scale-110">
                  <Play className="text-[#93c15f]" size={40} fill="currentColor" />
                </button>
              </div>
              
              {/* Property Card Overlay */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-lg p-4 shadow-lg">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="font-semibold text-gray-900">Premium Villa</h4>
                    <p className="text-sm text-gray-600">Westlands, Nairobi</p>
                  </div>
                  <span className="text-xl font-bold text-[#93c15f]">KSh 280,000/mo</span>
                </div>
                <div className="flex gap-4 text-sm text-gray-600 mb-3">
                  <span>3 Beds</span>
                  <span>2 Baths</span>
                  <span>2,800 sqft</span>
                </div>
                <a href="#" className="text-[#93c15f] hover:text-[#7ba84f] font-semibold text-sm inline-flex items-center gap-1">
                  View More
                  <ArrowRight size={14} />
                </a>
              </div>
            </div>
          </div>
          
          {/* Right Side - Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              With Us Help You Find Your Dream Home
            </h2>
            
            <p className="text-gray-600 mb-8 leading-relaxed">
              We provide comprehensive real estate services to help you find, buy, or rent the perfect property. 
              Our team of experienced agents is dedicated to making your property journey smooth and successful.
            </p>
            
            {/* Statistics */}
            <div className="grid grid-cols-3 gap-6 mb-8">
              <div>
                <div className="text-4xl font-bold text-[#93c15f] mb-2">400</div>
                <p className="text-gray-600 text-sm">New listings added</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-[#93c15f] mb-2">200+</div>
                <p className="text-gray-600 text-sm">Daily visitors</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-[#93c15f] mb-2">1k+</div>
                <p className="text-gray-600 text-sm">Verified agents</p>
              </div>
            </div>
            
            <button className="bg-[#93c15f] hover:bg-[#7ba84f] text-white px-8 py-3 rounded-lg font-semibold transition-colors inline-flex items-center gap-2">
              Read More
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default DreamHomeSection

