'use client'

import { useState } from 'react'
import NavigationBar from '@/components/NavigationBar'
import TopBar from '@/components/TopBar'
import SignInModal from '@/components/SignInModal'
import HeroSection from '@/components/HeroSection'
import SocialSidebar from '@/components/social/SocialSidebar'

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gray-50">
      <TopBar />
      <NavigationBar onJoinClick={() => setIsModalOpen(true)} />
      <SocialSidebar />

      <main>
        <HeroSection />

        <section id="promoted" className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center mb-12">Promoted Listings</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <img src="/images/aprtment.jpg" alt="Promoted Property" className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">Premium 2BR Apartment</h3>
                  <p className="text-gray-600 mb-4">Kileleshwa, Nairobi</p>
                  <p className="text-2xl font-bold text-blue-600">$1,500/month</p>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <img src="/images/new-appartment.jpg" alt="Promoted Property" className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">Executive 3BR Maisonette</h3>
                  <p className="text-gray-600 mb-4">Runda, Nairobi</p>
                  <p className="text-2xl font-bold text-blue-600">$2,800/month</p>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <img src="/images/aprtment.jpg" alt="Promoted Property" className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">Modern 1BR Studio</h3>
                  <p className="text-gray-600 mb-4">Westlands, Nairobi</p>
                  <p className="text-2xl font-bold text-blue-600">$950/month</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center mb-12">Key Features</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">💰</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Rent Collection</h3>
                <p className="text-gray-600">Automated rent collection with reminders and penalty tracking.</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🔧</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Maintenance Tracking</h3>
                <p className="text-gray-600">Manage maintenance requests from submission to completion.</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">📊</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Analytics Dashboard</h3>
                <p className="text-gray-600">Real-time insights on occupancy, revenue, and expenses.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="listings" className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center mb-12">Available Properties</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <img src="/api/placeholder/400/250" alt="Property" className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">2BR Apartment</h3>
                  <p className="text-gray-600 mb-4">Nairobi, Kenya</p>
                  <p className="text-2xl font-bold text-blue-600">$1,200/month</p>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <img src="/api/placeholder/400/250" alt="Property" className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">3BR Maisonette</h3>
                  <p className="text-gray-600 mb-4">Westlands, Nairobi</p>
                  <p className="text-2xl font-bold text-blue-600">$2,500/month</p>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <img src="/api/placeholder/400/250" alt="Property" className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">1BR Studio</h3>
                  <p className="text-gray-600 mb-4">Kilimani, Nairobi</p>
                  <p className="text-2xl font-bold text-blue-600">$800/month</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-gray-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>&copy; 2025 Property Management System. All rights reserved.</p>
        </div>
      </footer>

      <SignInModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  )
}
