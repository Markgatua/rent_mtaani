'use client'

import React, { useState, useEffect, useRef } from 'react'
import { Phone, Mail, MapPin } from 'lucide-react'

const TopBar = () => {
  const [isVisible, setIsVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)
  const [scrollStartTime, setScrollStartTime] = useState(null)
  const hideTimeoutRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      const scrollDelta = currentScrollY - lastScrollY
      
      // Clear any existing timeout
      if (hideTimeoutRef.current) {
        clearTimeout(hideTimeoutRef.current)
      }
      
      // At the top of the page
      if (currentScrollY < 10) {
        setIsVisible(true)
        setScrollStartTime(null)
        return
      }
      
      // When scrolling starts from top (first scroll down)
      if (scrollDelta > 0 && lastScrollY < 50 && !scrollStartTime) {
        setScrollStartTime(Date.now())
        setIsVisible(false)
        
        // Reappear after a brief moment (300ms)
        hideTimeoutRef.current = setTimeout(() => {
          setIsVisible(true)
          setScrollStartTime(null)
        }, 300)
      }
      // Continue scrolling - keep visible
      else if (currentScrollY > 50) {
        setIsVisible(true)
        setScrollStartTime(null)
      }
      // Scrolling up - always visible
      else if (scrollDelta < 0) {
        setIsVisible(true)
        setScrollStartTime(null)
      }
      
      setLastScrollY(currentScrollY)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (hideTimeoutRef.current) {
        clearTimeout(hideTimeoutRef.current)
      }
    }
  }, [lastScrollY, scrollStartTime])

  return (
    <div 
      className={`bg-[#93c15f] text-white py-2 fixed top-0 z-40 w-full transition-all duration-500 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'
      }`}
      style={{
        transformOrigin: 'top center',
      }}
    >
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
