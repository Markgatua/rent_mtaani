'use client'

import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import TopBar from '@/components/TopBar'
import NavigationBar from '@/components/NavigationBar'
import SocialSidebar from '@/components/social/SocialSidebar'
import Footer from '@/components/Footer'
import CityMap from '@/components/CityMap'
import { MapPin, Bed, Bath, Square } from 'lucide-react'
import { getRentalProperties } from '@/data/properties'

export default function CityExplorePage() {
  const params = useParams()
  const router = useRouter()

  const [searchTerm, setSearchTerm] = useState('')
  const [sublocation, setSublocation] = useState('')
  const [priceRange, setPriceRange] = useState({ min: '', max: '' })
  const [bedrooms, setBedrooms] = useState('')
  const [propertyType, setPropertyType] = useState('')

  // City Data
  const cityData = {
    nairobi: {
      name: 'Nairobi',
      properties: '1,234',
      sublocations: ['Kileleshwa', 'Lavington', 'Westlands', 'Kilimani', 'Ngong Road'],
      about:
        'Nairobi is Kenya’s vibrant capital, offering a mix of modern apartments, lively neighborhoods, and convenient access to schools, business hubs, and shopping areas.',
    },
    mombasa: {
      name: 'Mombasa',
      properties: '856',
      sublocations: ['Nyali', 'Bamburi', 'Likoni', 'Kizingo'],
      about:
        'Mombasa offers relaxed coastal living with access to beaches, resorts, and cultural heritage.',
    },
  }

  const cityName = params.city?.toLowerCase()
  const city = cityData[cityName]

  if (!city) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-700 text-xl">City not found</p>
      </div>
    )
  }

  // Fetch properties
  const allProperties = getRentalProperties()
  const cityProperties = allProperties.filter((p) =>
    p.location.toLowerCase().includes(city.name.toLowerCase())
  )

  // Apply filters
  const filteredProperties = cityProperties.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.location.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesSublocation =
      !sublocation || p.location.toLowerCase().includes(sublocation.toLowerCase())
    const matchesPrice =
      (!priceRange.min || p.price >= parseInt(priceRange.min)) &&
      (!priceRange.max || p.price <= parseInt(priceRange.max))
    const matchesBedrooms = !bedrooms || p.beds === parseInt(bedrooms)
    const matchesType = !propertyType || p.type === propertyType
    return matchesSearch && matchesSublocation && matchesPrice && matchesBedrooms && matchesType
  })

  // Pagination
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 8
  const totalPages = Math.ceil(filteredProperties.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const displayedProperties = filteredProperties.slice(startIndex, endIndex)

  const propertyTypes = [...new Set(cityProperties.map((p) => p.type))].sort()

  return (
    <div className="bg-gray-50 font-sans">
      <TopBar />
      <NavigationBar />
      <SocialSidebar />

      {/* push content below navbar */}
      <div className="pt-[140px]">

        {/* ABOUT SECTION */}
        <section className="max-w-7xl mx-auto px-4 lg:px-8 mb-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{city.name}</h1>
          <p className="text-gray-700 text-lg mb-6 max-w-3xl">{city.about}</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-4 rounded-xl shadow">
              <p className="text-gray-500 text-sm">Available Rentals</p>
              <p className="text-2xl font-bold">{city.properties}</p>
            </div>
            <div className="bg-white p-4 rounded-xl shadow">
              <p className="text-gray-500 text-sm">Top Areas</p>
              <p className="font-semibold">{city.sublocations.slice(0, 3).join(', ')}</p>
            </div>
            <div className="bg-white p-4 rounded-xl shadow">
              <p className="text-gray-500 text-sm">Average Price</p>
              <p className="font-semibold">KSh 20,000 – 120,000/mo</p>
            </div>
          </div>
        </section>

        {/* MAIN LAYOUT */}
        <div className="max-w-7xl mx-auto px-4 lg:px-8 flex gap-8">

          {/* FILTERS */}
          <aside className="hidden md:block w-80 bg-white rounded-xl shadow p-6 sticky top-[150px] h-fit">
            <h2 className="text-xl font-bold mb-4">Filters</h2>

            {/* SEARCH */}
            <input
              type="text"
              placeholder="Search…"
              className="w-full border p-2 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-[#93c15f]"
              onChange={(e) => {
                setSearchTerm(e.target.value)
                setCurrentPage(1)
              }}
            />

            {/* SUBLOCATION */}
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Sublocation</label>
              <select
                className="w-full border p-2 rounded-lg"
                onChange={(e) => {
                  setSublocation(e.target.value)
                  setCurrentPage(1)
                }}
              >
                <option value="">All</option>
                {city.sublocations.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            {/* PRICE */}
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Price Range</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  placeholder="Min"
                  className="w-1/2 border p-2 rounded-lg"
                  onChange={(e) => {
                    setPriceRange({ ...priceRange, min: e.target.value })
                    setCurrentPage(1)
                  }}
                />
                <input
                  type="number"
                  placeholder="Max"
                  className="w-1/2 border p-2 rounded-lg"
                  onChange={(e) => {
                    setPriceRange({ ...priceRange, max: e.target.value })
                    setCurrentPage(1)
                  }}
                />
              </div>
            </div>

            {/* BEDROOMS */}
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Bedrooms</label>
              <select
                className="w-full border p-2 rounded-lg"
                onChange={(e) => {
                  setBedrooms(e.target.value)
                  setCurrentPage(1)
                }}
              >
                <option value="">Any</option>
                <option value="1">1 Bedroom</option>
                <option value="2">2 Bedrooms</option>
                <option value="3">3 Bedrooms</option>
                <option value="4">4+ Bedrooms</option>
              </select>
            </div>

            {/* PROPERTY TYPE */}
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Property Type</label>
              <select
                className="w-full border p-2 rounded-lg"
                onChange={(e) => {
                  setPropertyType(e.target.value)
                  setCurrentPage(1)
                }}
              >
                <option value="">All</option>
                {propertyTypes.map((type) => (
                  <option key={type}>{type}</option>
                ))}
              </select>
            </div>
          </aside>

          {/* MAP + PROPERTIES */}
          <div className="flex-1 space-y-8">

            {/* MAP */}
            <div className="h-72 rounded-xl shadow overflow-hidden">
              <CityMap city={city} />
            </div>

            {/* PROPERTY GRID */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {displayedProperties.map((property) => (
                <div
                  key={property.id}
                  onClick={() => router.push(`/for-rent/${property.id}`)}
                  className="bg-white rounded-xl shadow hover:shadow-lg transition cursor-pointer"
                >
                  <img
                    src={property.image}
                    className="w-full h-56 object-cover rounded-t-xl"
                  />
                  <div className="p-4">
                    <h3 className="text-lg font-bold">{property.title}</h3>
                    <div className="flex items-center text-gray-600 mt-1">
                      <MapPin className="w-4 h-4 mr-1" />
                      {property.location}
                    </div>
                    <div className="flex gap-4 mt-3 text-gray-700">
                      <span className="flex items-center gap-1"><Bed size={18}/> {property.beds}</span>
                      <span className="flex items-center gap-1"><Bath size={18}/> {property.baths}</span>
                      <span className="flex items-center gap-1"><Square size={18}/> {property.sqft} sqft</span>
                    </div>
                    <p className="mt-3 text-[#718ba1] font-semibold text-lg">KSh {property.price.toLocaleString()}/mo</p>
                  </div>
                </div>
              ))}
            </div>

            {/* PAGINATION */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-3 mt-6">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(currentPage - 1)}
                  className="px-3 py-2 bg-gray-200 rounded disabled:opacity-50"
                >
                  Prev
                </button>
                <span className="text-gray-700">{currentPage} / {totalPages}</span>
                <button
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(currentPage + 1)}
                  className="px-3 py-2 bg-gray-200 rounded disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            )}

          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
