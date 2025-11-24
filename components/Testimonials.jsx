'use client'

import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      text: "Another fantastic testimonial! This workshop has helped me improve my design skills significantly. I'm really grateful for the opportunity.",
      author: "John Doe",
      role: "Property Owner",
      image: '/images/aprtment.jpg'
    },
    {
      id: 2,
      text: "Rent Mtaani made finding my dream apartment so easy. The platform is user-friendly and the agents are professional and helpful.",
      author: "Jane Smith",
      role: "Tenant",
      image: '/images/new-appartment.jpg'
    },
    {
      id: 3,
      text: "As a real estate agent, this platform has been a game-changer. I can manage all my listings efficiently and reach more clients.",
      author: "Mike Johnson",
      role: "Real Estate Agent",
      image: '/images/aprtment.jpg'
    },
    {
      id: 4,
      text: "Their curated listings and expert support made relocating to Nairobi seamless. I found a home that matched my lifestyle perfectly.",
      author: "Linda Wanjiku",
      role: "Corporate Tenant",
      image: '/images/new-appartment.jpg'
    },
    {
      id: 5,
      text: "From marketing to tenant screening, Rent Mtaani handles everything professionally. My occupancy rates have never been higher.",
      author: "Samuel Kariuki",
      role: "Landlord",
      image: '/images/aprtment.jpg'
    },
    {
      id: 6,
      text: "The team truly understands luxury living. They showcased my penthouse beautifully and secured premium tenants fast.",
      author: "Angela Oduor",
      role: "Property Investor",
      image: '/images/new-appartment.jpg'
    }
  ]

  const profileImages = testimonials.map((testimonial, index) => testimonial.image || (index % 2 === 0 ? '/images/aprtment.jpg' : '/images/new-appartment.jpg'))

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 }
  }

  const sliderVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 120 : -120,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (direction) => ({
      x: direction > 0 ? -120 : 120,
      opacity: 0
    })
  }

  const testimonialsPerView = 2
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(1)

  const getClampedIndex = useCallback(
    (index) => {
      const total = testimonials.length
      return (index % total + total) % total
    },
    [testimonials.length]
  )

  const handleNext = useCallback(() => {
    setDirection(1)
    setCurrentIndex((prev) => getClampedIndex(prev + testimonialsPerView))
  }, [getClampedIndex])

  const handlePrev = useCallback(() => {
    setDirection(-1)
    setCurrentIndex((prev) => getClampedIndex(prev - testimonialsPerView))
  }, [getClampedIndex])

  useEffect(() => {
    const interval = setInterval(() => {
      handleNext()
    }, 7000)

    return () => clearInterval(interval)
  }, [handleNext])

  const visibleTestimonials = useMemo(() => {
    return Array.from({ length: testimonialsPerView }).map((_, idx) => {
      const testimonialIndex = getClampedIndex(currentIndex + idx)
      return testimonials[testimonialIndex]
    })
  }, [currentIndex, getClampedIndex, testimonials])

  const backgroundImageUrl = '/images/new home.jpg'

  return (
    <section 
      className="py-16 relative bg-cover bg-center bg-no-repeat min-h-[600px]"
      style={{
        backgroundImage: `url("${backgroundImageUrl}")`
      }}
    >
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-black/50"></div>
      
      <div className="max-w-[95%] mx-auto px-2 sm:px-4 relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-white">
          Testimonials
        </h2>
        
        <div className="max-w-6xl mx-auto">
          {/* Sliding Testimonials */}
          <div className="relative overflow-hidden">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={`${currentIndex}-${direction}`}
                custom={direction}
                variants={sliderVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ type: 'spring', stiffness: 110, damping: 20 }}
                className="grid gap-6 md:grid-cols-2"
              >
                {visibleTestimonials.map((testimonial) => (
                  <motion.div
                    key={testimonial.id}
                    className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-2xl border border-white/40"
                    variants={cardVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                  >
                    <div className="text-5xl text-[#93c15f]/20 font-serif mb-4">"</div>
                    <p className="text-lg text-gray-700 leading-relaxed">
                      {testimonial.text}
                    </p>
                    <div className="mt-6 flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#93c15f]/50">
                        <img
                          src={testimonial.image}
                          alt={testimonial.author}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{testimonial.author}</p>
                        <p className="text-sm text-gray-600">{testimonial.role}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex justify-center gap-6 mt-10">
              <button
                onClick={handlePrev}
                className="w-12 h-12 rounded-full bg-white/80 text-gray-800 shadow-lg flex items-center justify-center hover:bg-white transition"
                aria-label="Previous testimonials"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={handleNext}
                className="w-12 h-12 rounded-full bg-white/80 text-gray-800 shadow-lg flex items-center justify-center hover:bg-white transition"
                aria-label="Next testimonials"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>
          
          {/* Profile Pictures Row */}
          <div className="flex justify-center items-center gap-4 flex-wrap">
            {profileImages.map((image, index) => (
              <motion.div
                key={index}
                className="w-16 h-16 rounded-full overflow-hidden border-4 border-white/80 shadow-lg hover:scale-110 transition-transform cursor-pointer"
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              >
                <img
                  src={image}
                  alt={`Testimonial ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials

