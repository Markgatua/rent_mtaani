'use client'

import { useState } from 'react'
import NavigationBar from '@/components/NavigationBar'
import TopBar from '@/components/TopBar'
import SignInModal from '@/components/SignInModal'
import HeroSection from '@/components/HeroSection'
import FeaturedListings from '@/components/FeaturedListings'
import LuxuryHomes from '@/components/LuxuryHomes'
import RentalsPreview from '@/components/RentalsPreview'
// import ForSalePreview from '@/components/ForSalePreview' // Commented out - only dealing with rentals
import ExploreCities from '@/components/ExploreCities'
import ServiceHelp from '@/components/ServiceHelp'
import DreamHomeSection from '@/components/DreamHomeSection'
import Testimonials from '@/components/Testimonials'
import ExclusiveAgents from '@/components/ExclusiveAgents'
import BrandLogos from '@/components/BrandLogos'
import SocialSidebar from '@/components/social/SocialSidebar'
import Footer from '@/components/Footer'

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[#718ba1]">
      <TopBar />
      <NavigationBar onJoinClick={() => setIsModalOpen(true)} />
      <SocialSidebar />

      <main>
        <HeroSection />
        <FeaturedListings />
        <LuxuryHomes />
        <RentalsPreview />
        {/* <ForSalePreview /> */} {/* Commented out - only dealing with rentals */}
        <ExploreCities />
        <ServiceHelp />
        {/* <DreamHomeSection /> */} {/* Commented out - should not appear after Service Help */}
        <Testimonials />
        <ExclusiveAgents />
        <BrandLogos />
      </main>

      <Footer />

      <SignInModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  )
}
