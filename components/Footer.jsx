'use client'

import React, { useState } from 'react'
import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react'

const Footer = () => {
  const [email, setEmail] = useState('')

  const handleSubscribe = (e) => {
    e.preventDefault()
    // Handle subscription logic here
    console.log('Subscribed:', email)
    setEmail('')
  }

  return (
    <footer className="bg-[#718ba1] text-white">
      <div className="max-w-[95%] mx-auto px-2 sm:px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mb-8">
          {/* Left Side - Company Info, Apps, Social Media */}
          <div className="lg:col-span-2 space-y-6">
            {/* Logo and Company Name */}
            <div className="flex items-center space-x-3">
              <img
                src="/logo-removebg-preview.png"
                alt="Rent Mtaani Logo"
                className="h-[70px] w-[70px] object-contain"
              />
              <span className="text-xl font-bold">Rent Mtaani</span>
            </div>

            {/* Customer Care and Live Support */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="text-gray-300 mb-1">Total Free Customer Care</p>
                <a href="tel:+254711098765" className="text-white hover:text-[#93c15f] transition-colors">
                  +(254) 711 098 765
                </a>
              </div>

              <div>
                <p className="text-gray-300 mb-1">Need Live Support?</p>
                <a href="mailto:info@rentmtaani.com" className="text-white hover:text-[#93c15f] transition-colors">
                  info@rentmtaani.com
                </a>
              </div>
            </div>

            {/* Apps Section */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Apps</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button className="flex items-center space-x-2 bg-gray-800 hover:bg-[#93c15f] px-4 py-2 rounded-lg transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C1.79 15.25 2.18 8.13 10.05 2.12c.32-.25.96-.7 1.32-.7.37 0 .97.43 1.32.7 1.59 1.15 2.73 2.03 3.82 3.11-2.84 2.01-5.24 4.74-6.96 7.85 1.73-.67 3.54-1.08 5.36-1.08 1.78 0 3.55.41 5.36 1.08-1.72-3.11-4.12-5.84-6.96-7.85 1.08-1.08 2.23-1.96 3.82-3.11.35-.27.95-.7 1.32-.7.36 0 1 .45 1.32.7 7.87 6.01 8.26 13.13 4.66 16.16z"/>
                  </svg>
                  <span className="text-sm">Download on the Apple Store</span>
                </button>
                <button className="flex items-center space-x-2 bg-gray-800 hover:bg-[#93c15f] px-4 py-2 rounded-lg transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
                  </svg>
                  <span className="text-sm">Get it on Google Play</span>
                </button>
              </div>
            </div>

            {/* Social Media */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Follow us on social media</h3>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-[#93c15f] transition-colors">
                  <Facebook size={24} />
                </a>
                <a href="#" className="text-gray-400 hover:text-[#93c15f] transition-colors">
                  <Twitter size={24} />
                </a>
                <a href="#" className="text-gray-400 hover:text-[#93c15f] transition-colors">
                  <Instagram size={24} />
                </a>
                <a href="#" className="text-gray-400 hover:text-[#93c15f] transition-colors">
                  <Linkedin size={24} />
                </a>
              </div>
            </div>
          </div>

          {/* Right Side - Newsletter and Navigation Links */}
          <div className="lg:col-span-3 space-y-6">
            {/* Newsletter */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Keep Yourself Up to Date</h3>
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  placeholder="Your Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-[#93c15f]"
                  required
                />
                <button
                  type="submit"
                  className="bg-[#93c15f] hover:bg-[#7ba84f] text-white font-semibold py-2 px-6 rounded-lg transition-colors whitespace-nowrap"
                >
                  Subscribe
                </button>
              </form>
            </div>

            {/* Navigation Links - Three Columns */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {/* Popular Search */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Popular Search</h3>
                <ul className="space-y-2">
                  <li>
                    <a href="/for-rent" className="text-gray-300 hover:text-[#93c15f] transition-colors">
                      Apartment for Rent
                    </a>
                  </li>
                  <li>
                    <a href="/for-rent" className="text-gray-300 hover:text-[#93c15f] transition-colors">
                      Apartment Low to High
                    </a>
                  </li>
                  {/* <li>
                    <a href="/for-sale" className="text-gray-300 hover:text-[#93c15f] transition-colors">
                      Offices for Buy
                    </a>
                  </li> */} {/* Commented out - only dealing with rentals */}
                  <li>
                    <a href="/for-rent" className="text-gray-300 hover:text-[#93c15f] transition-colors">
                      Offices for Rent
                    </a>
                  </li>
                </ul>
              </div>

              {/* Quick Links */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
                <ul className="space-y-2">
                  <li>
                    <a href="#" className="text-gray-300 hover:text-[#93c15f] transition-colors">
                      Terms of Use
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-gray-300 hover:text-[#93c15f] transition-colors">
                      Privacy Policy
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-gray-300 hover:text-[#93c15f] transition-colors">
                      Pricing Plans
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-gray-300 hover:text-[#93c15f] transition-colors">
                      Our Services
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-gray-300 hover:text-[#93c15f] transition-colors">
                      Contact Support
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-gray-300 hover:text-[#93c15f] transition-colors">
                      Careers
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-gray-300 hover:text-[#93c15f] transition-colors">
                      FAQs
                    </a>
                  </li>
                </ul>
              </div>

              {/* Discover */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Discover</h3>
                <ul className="space-y-2">
                  <li>
                    <a href="#" className="text-gray-300 hover:text-[#93c15f] transition-colors">
                      Nairobi
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-gray-300 hover:text-[#93c15f] transition-colors">
                      Mombasa
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-gray-300 hover:text-[#93c15f] transition-colors">
                      Kisumu
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-gray-300 hover:text-[#93c15f] transition-colors">
                      Nakuru
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-white text-sm">
              © Rent Mtaani 2025 - All rights reserved
            </p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <a href="#" className="text-white hover:text-[#93c15f] text-sm transition-colors">
                Privacy
              </a>
              <span className="text-white">·</span>
              <a href="#" className="text-white hover:text-[#93c15f] text-sm transition-colors">
                Terms
              </a>
              <span className="text-white">·</span>
              <a href="#" className="text-white hover:text-[#93c15f] text-sm transition-colors">
                Sitemap
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
