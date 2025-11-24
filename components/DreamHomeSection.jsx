'use client'

import { motion } from "framer-motion";
import { ArrowRight, ArrowLeft, Star, Shield, Award, Search, MapPin, Calendar, Users, DollarSign, Home, Square } from "lucide-react";
import { useState } from "react";

export default function HeroSection() {
  const [activeFilter, setActiveFilter] = useState("location");
  const [filters, setFilters] = useState({
    location: "",
    checkIn: "",
    checkOut: "",
    guests: "",
    priceRange: [0, 1000000],
    propertyType: "",
    bedrooms: "",
    bathrooms: "",
    area: ""
  });

  const propertyTypes = [
    "Apartment", "Villa", "House", "Condo", "Penthouse",
    "Studio", "Townhouse", "Duplex", "Bungalow", "Mansion"
  ];

  const updateFilter = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  return (
    <section className="relative h-[95vh] min-h-[800px] bg-gray-900 text-white overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src="/nai2.jpg"
          alt="Luxury Home"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-black/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />
      </div>

      {/* Trust Badges */}
      <div className="relative z-20 pt-8 px-4 md:px-8">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-6 text-sm text-white/90">
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
            <Shield className="w-4 h-4" />
            <span>Verified Properties</span>
          </div>
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
            <Award className="w-4 h-4" />
            <span>Premium Locations</span>
          </div>
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
            <Star className="w-4 h-4" />
            <span>5-Star Service</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col justify-center h-full pb-48">
        <div className="max-w-7xl mx-auto px-4 md:px-8 w-full">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-4"
            >
              <span className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium border border-white/20">
                Premium Real Estate
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
            >
              Find Your
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-300">
                Dream Home
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-xl text-gray-200 mb-8 leading-relaxed max-w-xl"
            >
              Discover exclusive properties in prime locations with unparalleled
              luxury and sophisticated design.
            </motion.p>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="flex flex-wrap gap-8 text-white/80"
            >
              <div>
                <div className="text-2xl font-bold text-white">500+</div>
                <div className="text-sm">Premium Properties</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">25+</div>
                <div className="text-sm">Prime Locations</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">98%</div>
                <div className="text-sm">Client Satisfaction</div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <div className="absolute inset-0 flex items-center justify-between px-4 md:px-8 z-10 pointer-events-none">
        <button className="pointer-events-auto p-3 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300 border border-white/20 hover:scale-105">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <button className="pointer-events-auto p-3 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300 border border-white/20 hover:scale-105">
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>

      {/* Enhanced Property Search */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 z-30 w-full max-w-7xl px-4 md:px-8 pb-8">
        <div className="bg-white/95 backdrop-blur-md border border-white/20 rounded-2xl shadow-2xl overflow-hidden">
          {/* Main Search Row */}
          <div className="grid grid-cols-2 lg:grid-cols-10 gap-1 p-2">
            {/* Location */}
            <div className="col-span-2 lg:col-span-2">
              <div
                className={`flex items-center gap-3 p-4 rounded-xl cursor-pointer transition-all ${activeFilter === "location" ? "bg-blue-50 border border-blue-200" : "hover:bg-gray-50"
                  }`}
                onClick={() => setActiveFilter("location")}
              >
                <MapPin className="w-5 h-5 text-gray-400" />
                <div className="flex-1 min-w-0">
                  <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">
                    Location
                  </label>
                  <input
                    type="text"
                    placeholder="Where to?"
                    value={filters.location}
                    onChange={(e) => updateFilter("location", e.target.value)}
                    className="w-full text-gray-900 placeholder-gray-600 focus:outline-none text-sm font-medium bg-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Dates */}
            <div className="col-span-1 lg:col-span-2">
              <div
                className={`flex items-center gap-3 p-4 rounded-xl cursor-pointer transition-all ${activeFilter === "checkIn" ? "bg-blue-50 border border-blue-200" : "hover:bg-gray-50"
                  }`}
                onClick={() => setActiveFilter("checkIn")}
              >
                <Calendar className="w-5 h-5 text-gray-400" />
                <div className="flex-1">
                  <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">
                    Check-in
                  </label>
                  <input
                    type="date"
                    value={filters.checkIn}
                    onChange={(e) => updateFilter("checkIn", e.target.value)}
                    className="w-full text-gray-900 focus:outline-none text-sm font-medium bg-transparent"
                  />
                </div>
              </div>
            </div>

            <div className="col-span-1 lg:col-span-2">
              <div
                className={`flex items-center gap-3 p-4 rounded-xl cursor-pointer transition-all ${activeFilter === "checkOut" ? "bg-blue-50 border border-blue-200" : "hover:bg-gray-50"
                  }`}
                onClick={() => setActiveFilter("checkOut")}
              >
                <Calendar className="w-5 h-5 text-gray-400" />
                <div className="flex-1">
                  <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">
                    Check-out
                  </label>
                  <input
                    type="date"
                    value={filters.checkOut}
                    onChange={(e) => updateFilter("checkOut", e.target.value)}
                    className="w-full text-gray-900 focus:outline-none text-sm font-medium bg-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Guests */}
            <div className="col-span-1 lg:col-span-2">
              <div
                className={`flex items-center gap-3 p-4 rounded-xl cursor-pointer transition-all ${activeFilter === "guests" ? "bg-blue-50 border border-blue-200" : "hover:bg-gray-50"
                  }`}
                onClick={() => setActiveFilter("guests")}
              >
                <Users className="w-5 h-5 text-gray-400" />
                <div className="flex-1">
                  <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">
                    Guests
                  </label>
                  <select
                    value={filters.guests}
                    onChange={(e) => updateFilter("guests", e.target.value)}
                    className="w-full text-gray-900 focus:outline-none text-sm font-medium bg-transparent"
                  >
                    <option value="">Add guests</option>
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                    <option value="5+">5+ Guests</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Search Button */}
            <div className="col-span-1 lg:col-span-2">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full h-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-xl flex items-center justify-center gap-2 p-4 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                <Search className="w-5 h-5" />
                <span className="font-semibold text-sm">Search</span>
              </motion.button>
            </div>
          </div>

          {/* Expanded Filters - appears when active */}
          {activeFilter && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="border-t border-gray-200 p-6"
            >
              <div className="max-w-4xl mx-auto">
                {activeFilter === "location" && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {["New York", "Los Angeles", "Miami", "Chicago", "San Francisco", "Las Vegas", "Boston", "Austin"].map((city) => (
                      <button
                        key={city}
                        onClick={() => updateFilter("location", city)}
                        className={`p-3 rounded-lg text-left transition-all ${filters.location === city
                            ? "bg-blue-100 text-blue-700 border border-blue-300"
                            : "bg-gray-100 hover:bg-gray-200"
                          }`}
                      >
                        <div className="font-medium">{city}</div>
                      </button>
                    ))}
                  </div>
                )}

                {activeFilter === "priceRange" && (
                  <div className="space-y-4">
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>${filters.priceRange[0].toLocaleString()}</span>
                      <span>${filters.priceRange[1].toLocaleString()}</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="1000000"
                      step="10000"
                      value={filters.priceRange[1]}
                      onChange={(e) => updateFilter("priceRange", [filters.priceRange[0], parseInt(e.target.value)])}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    />
                    <div className="flex gap-4">
                      <button
                        onClick={() => updateFilter("priceRange", [0, 300000])}
                        className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium transition-colors"
                      >
                        Under $300K
                      </button>
                      <button
                        onClick={() => updateFilter("priceRange", [300000, 600000])}
                        className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium transition-colors"
                      >
                        $300K-$600K
                      </button>
                      <button
                        onClick={() => updateFilter("priceRange", [600000, 1000000])}
                        className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium transition-colors"
                      >
                        $600K+
                      </button>
                    </div>
                  </div>
                )}

                {/* Additional filter options can be added here */}
              </div>
            </motion.div>
          )}

          {/* Quick Filter Bar */}
          <div className="border-t border-gray-200 px-6 py-4 bg-gray-50/80">
            <div className="flex flex-wrap items-center gap-4">
              <span className="text-sm font-medium text-gray-600">Filters:</span>

              <button
                onClick={() => setActiveFilter(activeFilter === "priceRange" ? "" : "priceRange")}
                className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-300 rounded-lg hover:border-blue-500 transition-colors"
              >
                <DollarSign className="w-4 h-4 text-gray-500" />
                <span className="text-sm font-medium text-gray-700">
                  Price: ${filters.priceRange[0].toLocaleString()} - ${filters.priceRange[1].toLocaleString()}
                </span>
              </button>

              <select
                value={filters.propertyType}
                onChange={(e) => updateFilter("propertyType", e.target.value)}
                className="px-3 py-2 bg-white border border-gray-300 rounded-lg hover:border-blue-500 transition-colors text-sm font-medium text-gray-700"
              >
                <option value="">All Types</option>
                {propertyTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>

              <select
                value={filters.bedrooms}
                onChange={(e) => updateFilter("bedrooms", e.target.value)}
                className="px-3 py-2 bg-white border border-gray-300 rounded-lg hover:border-blue-500 transition-colors text-sm font-medium text-gray-700"
              >
                <option value="">Any Beds</option>
                <option value="1">1+ Bed</option>
                <option value="2">2+ Beds</option>
                <option value="3">3+ Beds</option>
                <option value="4">4+ Beds</option>
              </select>

              <button
                onClick={() => setActiveFilter(activeFilter === "more" ? "" : "more")}
                className="text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
              >
                More filters
              </button>

              <button className="text-sm font-medium text-gray-600 hover:text-gray-700 transition-colors ml-auto">
                Clear all
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 z-20">
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center"
        >
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2" />
        </motion.div>
      </div>
    </section>
  );
}
