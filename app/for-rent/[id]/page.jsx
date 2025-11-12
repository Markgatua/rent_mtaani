'use client'

import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import NavigationBar from '@/components/NavigationBar'
import TopBar from '@/components/TopBar'
import SocialSidebar from '@/components/social/SocialSidebar'
import { MapPin, Bed, Bath, Square, ArrowLeft } from 'lucide-react'

export default function PropertyDetailsPage() {
  const params = useParams()
  const router = useRouter()
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false)
  const [enquiryForm, setEnquiryForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })

  // Sample rental properties data (same as in the main page)
  const rentalProperties = [
    {
      id: 1,
      title: 'Modern 2BR Apartment',
      location: 'Westlands, Nairobi',
      price: 45000,
      type: '2 Bedroom',
      beds: 2,
      baths: 2,
      area: 1200,
      image: '/images/new-appartment.jpg',
      images: ['/images/new-appartment.jpg', '/images/aprtment.jpg', '/images/new-appartment.jpg'],
      video: 'https://example.com/video1.mp4',
      features: ['Parking', 'Security', 'Gym', 'Swimming Pool'],
      description: 'Beautiful modern apartment in the heart of Westlands with stunning city views.',
      availability: 'available',
      vacateDate: null
    },
    {
      id: 2,
      title: 'Executive 3BR Maisonette',
      location: 'Kilimani, Nairobi',
      price: 65000,
      type: '3 Bedroom',
      beds: 3,
      baths: 3,
      area: 1800,
      image: '/images/aprtment.jpg',
      images: ['/images/aprtment.jpg', '/images/new-appartment.jpg'],
      video: null,
      features: ['Garden', 'Parking', 'Security', 'Servant Quarter'],
      description: 'Spacious maisonette perfect for families, located in a quiet residential area.',
      availability: 'available_soon',
      vacateDate: '2026-01-15'
    },
    {
      id: 3,
      title: 'Cozy 1BR Studio',
      location: 'Karen, Nairobi',
      price: 35000,
      type: '1 Bedroom',
      beds: 1,
      baths: 1,
      area: 600,
      image: '/images/new-appartment.jpg',
      images: ['/images/new-appartment.jpg'],
      video: 'https://example.com/video3.mp4',
      features: ['Parking', 'Security', 'Garden View'],
      description: 'Compact and comfortable studio apartment ideal for young professionals.',
      availability: 'available',
      vacateDate: null
    },
    {
      id: 4,
      title: 'Luxury 4BR Penthouse',
      location: 'Parklands, Nairobi',
      price: 120000,
      type: '4 Bedroom',
      beds: 4,
      baths: 4,
      area: 2500,
      image: '/images/aprtment.jpg',
      images: ['/images/aprtment.jpg', '/images/new-appartment.jpg', '/images/aprtment.jpg'],
      video: null,
      features: ['Rooftop Terrace', 'Parking', 'Security', 'Concierge', 'Gym'],
      description: 'Exclusive penthouse with panoramic views and premium amenities.',
      availability: 'occupied',
      vacateDate: null
    },
    {
      id: 5,
      title: 'Charming Bedsitter',
      location: 'Eastlands, Nairobi',
      price: 15000,
      type: 'Bedsitter',
      beds: 1,
      baths: 1,
      area: 300,
      image: '/images/new-appartment.jpg',
      images: ['/images/new-appartment.jpg'],
      video: null,
      features: ['Security', 'Water'],
      description: 'Affordable and well-maintained bedsitter perfect for students or young professionals.',
      availability: 'available_soon',
      vacateDate: '2026-02-01'
    },
    {
      id: 6,
      title: 'Family Townhouse',
      location: 'Runda, Nairobi',
      price: 85000,
      type: '4 Bedroom',
      beds: 4,
      baths: 3,
      area: 2200,
      image: '/images/aprtment.jpg',
      images: ['/images/aprtment.jpg', '/images/new-appartment.jpg'],
      video: 'https://example.com/video6.mp4',
      features: ['Garden', 'Parking', 'Security', 'Borehole'],
      description: 'Beautiful townhouse in a gated community, perfect for growing families.',
      availability: 'available',
      vacateDate: null
    }
  ]

  const property = rentalProperties.find(p => p.id === parseInt(params.id))

  if (!property) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Property Not Found</h1>
          <button
            onClick={() => router.push('/for-rent')}
            className="bg-[#718ba1] text-white px-6 py-2 rounded-lg hover:bg-[#718ba1]/80"
          >
            Back to Rentals
          </button>
        </div>
      </div>
    )
  }

  const handleEnquirySubmit = (e) => {
    e.preventDefault()
    // Handle enquiry submission here
    alert('Enquiry submitted successfully!')
    setEnquiryModalOpen(false)
    setEnquiryForm({ name: '', email: '', phone: '', message: '' })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <TopBar />
      <NavigationBar />
      <SocialSidebar />

      {/* Back Button */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <button
          onClick={() => router.push('/for-rent')}
          className="flex items-center text-[#718ba1] hover:text-[#718ba1]/80 mb-6"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back to Rentals
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {/* Property Title and Price */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">{property.title}</h1>
          <div className="flex items-center text-gray-600 mb-4">
            <MapPin className="h-5 w-5 mr-2" />
            {property.location}
          </div>
          <div className="text-3xl font-bold text-[#718ba1] mb-6">
            KSh {property.price.toLocaleString()}/month
          </div>

          {property.availability === 'available_soon' && (
            <div className="bg-orange-100 border-l-4 border-orange-500 text-orange-700 p-4 mb-6">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-orange-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm">
                    <strong>Available Soon!</strong> This property will be available from {new Date(property.vacateDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}. Contact us now to reserve it early!
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Image Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {property.images.map((image, index) => (
            <div key={index} className="aspect-video">
              <img
                src={image}
                alt={`${property.title} - Image ${index + 1}`}
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
          ))}
        </div>

        {/* Video Section */}
        {property.video && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Property Video</h2>
            <div className="aspect-video max-w-4xl">
              <video
                controls
                className="w-full h-full rounded-lg"
                poster={property.image}
              >
                <source src={property.video} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        )}

        {/* Property Details */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Details */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Property Details</h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
              <div className="text-center">
                <Bed className="h-8 w-8 mx-auto mb-2 text-[#718ba1]" />
                <div className="font-semibold">{property.beds}</div>
                <div className="text-sm text-gray-600">Bedrooms</div>
              </div>
              <div className="text-center">
                <Bath className="h-8 w-8 mx-auto mb-2 text-[#718ba1]" />
                <div className="font-semibold">{property.baths}</div>
                <div className="text-sm text-gray-600">Bathrooms</div>
              </div>
              <div className="text-center">
                <Square className="h-8 w-8 mx-auto mb-2 text-[#718ba1]" />
                <div className="font-semibold">{property.area}</div>
                <div className="text-sm text-gray-600">Sq Ft</div>
              </div>
              <div className="text-center">
                <div className="h-8 w-8 mx-auto mb-2 bg-[#718ba1] rounded-full flex items-center justify-center text-white font-bold">
                  {property.type.split(' ')[0]}
                </div>
                <div className="text-sm text-gray-600">Type</div>
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Description</h3>
              <p className="text-gray-700 leading-relaxed">{property.description}</p>
            </div>

            <div className="mb-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Features & Amenities</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {property.features.map((feature, index) => (
                  <div key={index} className="flex items-center">
                    <div className="w-2 h-2 bg-[#718ba1] rounded-full mr-3"></div>
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Enquiry Section */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6 sticky top-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Interested in this property?</h3>
              <p className="text-gray-600 mb-6">Contact us for more information or to schedule a viewing.</p>

              <button
                onClick={() => setEnquiryModalOpen(true)}
                className="w-full bg-[#718ba1] text-white py-3 rounded-lg hover:bg-[#718ba1]/80 transition-colors duration-200 font-semibold mb-4"
              >
                Send Enquiry
              </button>

              <div className="text-sm text-gray-500">
                <p className="mb-2">📞 +254 700 000 000</p>
                <p>✉️ info@rentmtaani.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enquiry Modal */}
      {enquiryModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg max-w-md w-full mx-4">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-2xl font-bold text-gray-900">Send Enquiry</h2>
                <button
                  onClick={() => setEnquiryModalOpen(false)}
                  className="text-gray-400 hover:text-gray-600 text-xl"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleEnquirySubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                  <input
                    type="text"
                    required
                    value={enquiryForm.name}
                    onChange={(e) => setEnquiryForm({...enquiryForm, name: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#718ba1] focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    required
                    value={enquiryForm.email}
                    onChange={(e) => setEnquiryForm({...enquiryForm, email: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#718ba1] focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                  <input
                    type="tel"
                    required
                    value={enquiryForm.phone}
                    onChange={(e) => setEnquiryForm({...enquiryForm, phone: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#718ba1] focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                  <textarea
                    rows={4}
                    value={enquiryForm.message}
                    onChange={(e) => setEnquiryForm({...enquiryForm, message: e.target.value})}
                    placeholder={`I'm interested in ${property.title}...`}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#718ba1] focus:border-transparent"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#718ba1] text-white py-3 rounded-lg hover:bg-[#718ba1]/80 transition-colors duration-200 font-semibold"
                >
                  Send Enquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
