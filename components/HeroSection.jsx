'use client'

import { motion } from "framer-motion";
import { ArrowRight, ArrowLeft } from "lucide-react";
import PropertySearch from "./PropertySearch";

export default function HeroSection() {
  return (
    <section className="relative h-[90vh] bg-[#718ba1] text-white overflow-hidden pt-24">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/nai2.jpg"
          alt="Luxury Home"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#718ba1] to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-center h-full text-center md:text-left px-10 md:px-28">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold mb-6 drop-shadow-2xl"
        >
          Luxury Real Estate
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="max-w-2xl text-lg md:text-xl text-gray-200 mb-10 leading-relaxed"
        >
          Our portfolio includes exquisite properties nestled in prime locations and
          prestigious neighborhoods renowned for their desirability.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <button
            onClick={() => {
              const element = document.querySelector('#promoted');
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#93c15f] hover:bg-[#5f8a3a] hover:scale-105 hover:shadow-lg text-white text-lg rounded-full transition-all shadow-md cursor-pointer"
          >
            Explore Homes
            <ArrowRight className="w-5 h-5" />
          </button>
        </motion.div>
      </div>

      {/* Arrows (optional, for slider control) */}
      <div className="absolute inset-0 flex justify-between items-center px-6 md:px-10 z-5">
        <button className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <button className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition">
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>

      {/* Social links moved to global floating sidebar */}

      {/* Property Search - Positioned at bottom edge */}
      <div className="absolute bottom-0 left-0 right-0 z-30 pb-8">
        <PropertySearch />
      </div>
    </section>
  );
}
