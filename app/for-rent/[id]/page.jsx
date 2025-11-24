'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import NavigationBar from '@/components/NavigationBar'
import TopBar from '@/components/TopBar'
import SocialSidebar from '@/components/social/SocialSidebar'
import { MapPin, Bed, Bath, Square, ArrowLeft } from 'lucide-react'
import { getPropertyById, getAgentById, getFeaturedProperties } from '@/data/properties'
import Footer from '@/components/Footer'
import { getCurrentUser, isAuthenticated } from '@/lib/auth'

export default function PropertyDetailsPage() {
  const params = useParams()
  const router = useRouter()
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false)
  const [currentUser, setCurrentUser] = useState(null)
  const [enquiryForm, setEnquiryForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })

  // Check if user is authenticated
  useEffect(() => {
    if (isAuthenticated()) {
      const user = getCurrentUser()
      setCurrentUser(user)
    }
  }, [])

  // Get property from shared data
  const property = getPropertyById(params.id)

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

  const suggestions = getFeaturedProperties('rent').filter(p => p.id !== property.id).slice(0, 8)

  return (
    <div className="min-h-screen bg-gray-50">
      <TopBar />
      <NavigationBar />
      <SocialSidebar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pt-40">
        <button
          onClick={() => router.push('/for-rent')}
          className="flex items-center text-[#718ba1] hover:text-[#718ba1]/80 mb-6"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back to Rentals
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">{property.title}</h1>
          <div className="flex items-center text-gray-600 mb-4">
            <MapPin className="h-5 w-5 mr-2" />
            {property.location}
          </div>
          <div className="text-3xl font-bold text-[#718ba1] mb-6">
            KSh {property.price?.toLocaleString()}/month
          </div>

          {property.availability === 'available_soon' && property.vacateDate && (
            <div className="bg-orange-100 border-l-4 border-orange-500 text-orange-700 p-4 mb-6">
              <div className="flex">
                <div className="shrink-0">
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

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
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
                  {property.type?.split(' ')[0]}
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

          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6 sticky top-6 mb-6">
              <h3 className="text-lg font-bold text-gray-900 mb-3">Pricing & Fees</h3>
              <div className="text-gray-700 mb-3">
                <div className="flex justify-between mb-2">
                  <div className="text-sm text-gray-600">Rent</div>
                  <div className="font-semibold">KSh {property.price?.toLocaleString()}</div>
                </div>
                {property.deposit != null && (
                  <div className="flex justify-between mb-2">
                    <div className="text-sm text-gray-600">Deposit</div>
                    <div className="font-semibold">KSh {property.deposit?.toLocaleString()}</div>
                  </div>
                )}

                {property.pricingFees && (
                  <div className="mt-2">
                    {(() => {
                      const feeLabels = {
                        garbageFees: 'Garbage Fees',
                        securityFees: 'Security Fees',
                        waterDeposit: 'Water Deposit',
                        keyReplacement: 'Key Replacement',
                        paintingFee: 'Painting Fee',
                        maintenanceFee: 'Maintenance Fee',
                        cleaningFee: 'Cleaning Fee'
                      }
                      return Object.entries(property.pricingFees).map(([key, value]) => (
                        <div key={key} className="flex justify-between text-sm text-gray-600">
                          <div>{feeLabels[key] ?? key}</div>
                          <div>KSh {Number(value).toLocaleString()}</div>
                        </div>
                      ))
                    })()}
                  </div>
                )}
              </div>

              <h4 className="text-sm font-semibold text-gray-900 mt-4 mb-2">Key Details</h4>
              <div className="text-sm text-gray-600">
                {property.keyDetails?.unitType && (
                  <div className="mb-1">🏠 {property.keyDetails.unitType}</div>
                )}
                {property.keyDetails?.locationName && (
                  <div className="mb-1">📍 {property.keyDetails.locationName}</div>
                )}
                {property.keyDetails?.streetLandmark && (
                  <div className="mb-1">🗺️ {property.keyDetails.streetLandmark}</div>
                )}
                {property.keyDetails?.managedBy && (
                  <div className="mb-1">🏢 Managed By: {property.keyDetails.managedBy}</div>
                )}
              </div>

              <div className="mt-4 border-t pt-4 text-sm text-gray-700">
                {(() => {
                  const agent = property.agentId ? getAgentById(property.agentId) : null
                  if (agent) {
                    return (
                      <div className="flex items-center">
                        {agent.logo && (
                          <img src={agent.logo} alt={agent.name} className="h-10 w-10 rounded mr-3 object-contain" />
                        )}
                        <div>
                          <div className="font-semibold">Managed by Agent</div>
                          <div className="text-gray-600">{agent.name}</div>
                        </div>
                      </div>
                    )
                  }

                  if (property.owner) {
                    return (
                      <div>
                        <div className="font-semibold">Managed by Landlord</div>
                        <div className="text-gray-600">{property.owner.name}</div>
                        {property.owner.phone && <div className="text-gray-600">📞 {property.owner.phone}</div>}
                        {property.owner.email && <div className="text-gray-600">✉️ {property.owner.email}</div>}
                      </div>
                    )
                  }

                  return (
                    <div>
                      <div className="font-semibold">Managed by Landlord</div>
                      <div className="text-gray-600">Contact the listing owner for more details.</div>
                    </div>
                  )
                })()}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 sticky top-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Interested in this property?</h3>
              <p className="text-gray-600 mb-6">Contact us for more information or to schedule a viewing.</p>

              <button
                onClick={() => {
                  if (isAuthenticated() && currentUser?.role === 'tenant') {
                    router.push(`/dashboard/tenant?property=${params.id}&action=apply`)
                  } else {
                    router.push('/login?role=tenant&redirect=/for-rent/' + params.id)
                  }
                }}
                className="w-full bg-[#93c15f] text-white py-3 rounded-lg hover:bg-[#7ba84f] transition-colors duration-200 font-semibold mb-3"
              >
                {currentUser?.role === 'tenant' ? 'Apply to Rent' : 'Rent Now'}
              </button>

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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Discover More Properties</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {suggestions.map((p) => (
            <div key={p.id} className="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100 cursor-pointer" onClick={() => router.push(`/for-rent/${p.id}`)}>
              <div className="h-40 overflow-hidden">
                <img src={p.image} alt={p.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-1">{p.title}</h3>
                <div className="text-sm text-gray-600 mb-2">{p.location}</div>
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-700 font-bold">KSh {p.price.toLocaleString()}</div>
                  <div className="text-xs text-gray-500">{p.beds}bd • {p.baths}ba</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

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

      <Footer />
    </div>
  )
}
