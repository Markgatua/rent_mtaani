'use client';

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, MapPin, Home, BedDouble, SlidersHorizontal } from "lucide-react";

export default function HeroSection() {
  const [showMoreFilters, setShowMoreFilters] = useState(false);

  return (
    <section className="relative h-screen bg-white overflow-hidden">

      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/nai2.jpg"
          alt="Nairobi Rentals"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]" />
      </div>

      {/* Center Content */}
      <div className="relative z-10 flex flex-col justify-center items-center h-full px-4">

        {/* Title */}
        <div className="max-w-3xl w-full text-center mb-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-6xl font-bold mb-4 text-white tracking-tight"
          >
            Find Your Perfect Home in Kenya
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-lg md:text-xl text-white/90 font-light"
          >
            Explore apartments, bedsitters & furnished homes across Nairobi
          </motion.p>
        </div>

        {/* Filter Box */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="w-full max-w-4xl flex flex-col items-center"
        >
          <div className="bg-white/90 backdrop-blur-xl rounded-2xl shadow-[0_8px_35px_rgba(0,0,0,0.15)] p-6 w-full">

            {/* Badge */}
            <div className="mb-5 bg-green-50 rounded-xl py-3 px-5 border border-green-100">
              <p className="text-sm text-green-700 font-semibold flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                Homes Available for Rent
              </p>
            </div>

            {/* Basic Filters */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

              {/* Location */}
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Location (e.g. Kilimani, Westlands)"
                  className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-300 
                  focus:border-green-600 focus:ring-2 focus:ring-green-200 transition"
                />
              </div>

              {/* Property Type */}
              <div className="relative">
                <Home className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <select className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-300 
                focus:border-green-600 focus:ring-2 focus:ring-green-200 transition bg-white">
                  <option value="">Property Type</option>
                  <option value="apartment">Apartment</option>
                  <option value="bedsitter">Bedsitter</option>
                  <option value="1bed">1 Bedroom</option>
                  <option value="2bed">2 Bedroom</option>
                  <option value="furnished">Furnished</option>
                </select>
              </div>

              {/* Bedrooms */}
              <div className="relative">
                <BedDouble className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <select className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-300 
                focus:border-green-600 focus:ring-2 focus:ring-green-200 transition bg-white">
                  <option value="">Bedrooms</option>
                  <option value="studio">Studio / Bedsitter</option>
                  <option value="1">1 Bedroom</option>
                  <option value="2">2 Bedrooms</option>
                  <option value="3plus">3+ Bedrooms</option>
                </select>
              </div>

              {/* Search Button */}
              <button className="bg-green-600 hover:bg-green-700 text-white font-semibold 
              rounded-xl shadow-lg shadow-green-600/30 py-4 px-4 flex justify-center items-center gap-2 transition">
                <Search className="w-5 h-5" />
                Search
              </button>
            </div>

            {/* More Filters Toggle */}
            <div className="mt-4 text-center">
              <button
                onClick={() => setShowMoreFilters(!showMoreFilters)}
                className="text-sm text-green-700 hover:text-green-800 font-medium flex items-center gap-1 mx-auto"
              >
                <SlidersHorizontal className="w-4 h-4" />
                {showMoreFilters ? "Hide filters" : "+ More filters (price, amenities, furnished...)"}
              </button>
            </div>

            {/* More Filters Content */}
            <AnimatePresence>
              {showMoreFilters && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 overflow-hidden"
                >

                  {/* Price Range */}
                  <div>
                    <label className="text-gray-700 text-sm font-medium mb-1 block">
                      Price Range (KES)
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="number"
                        placeholder="Min"
                        className="w-full px-3 py-3 rounded-xl border border-gray-300 
                        focus:border-green-600 focus:ring-2 focus:ring-green-200 transition"
                      />
                      <input
                        type="number"
                        placeholder="Max"
                        className="w-full px-3 py-3 rounded-xl border border-gray-300 
                        focus:border-green-600 focus:ring-2 focus:ring-green-200 transition"
                      />
                    </div>
                  </div>

                  {/* Amenities */}
                  <div>
                    <label className="text-gray-700 text-sm font-medium mb-1 block">
                      Amenities
                    </label>
                    <select className="w-full px-4 py-3 rounded-xl border border-gray-300 
                    focus:border-green-600 focus:ring-2 focus:ring-green-200 transition bg-white">
                      <option value="">Choose amenities</option>
                      <option value="parking">Parking</option>
                      <option value="security">24/7 Security</option>
                      <option value="wifi">Wi-Fi</option>
                      <option value="pool">Swimming Pool</option>
                      <option value="gym">Gym</option>
                    </select>
                  </div>

                  {/* Furnished */}
                  <div>
                    <label className="text-gray-700 text-sm font-medium mb-1 block">
                      Furnished
                    </label>
                    <select className="w-full px-4 py-3 rounded-xl border border-gray-300 
                    focus:border-green-600 focus:ring-2 focus:ring-green-200 transition bg-white">
                      <option value="">Any</option>
                      <option value="yes">Furnished</option>
                      <option value="semi">Semi-furnished</option>
                      <option value="no">Not furnished</option>
                    </select>
                  </div>

                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
