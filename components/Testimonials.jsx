'use client'

import React from 'react'

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      text: "Another fantastic testimonial! This workshop has helped me improve my design skills significantly. I'm really grateful for the opportunity.",
      author: "John Doe",
      role: "Property Owner"
    },
    {
      id: 2,
      text: "Rent Mtaani made finding my dream apartment so easy. The platform is user-friendly and the agents are professional and helpful.",
      author: "Jane Smith",
      role: "Tenant"
    },
    {
      id: 3,
      text: "As a real estate agent, this platform has been a game-changer. I can manage all my listings efficiently and reach more clients.",
      author: "Mike Johnson",
      role: "Real Estate Agent"
    }
  ]

  const profileImages = [
    '/images/aprtment.jpg',
    '/images/new-appartment.jpg',
    '/images/aprtment.jpg',
    '/images/new-appartment.jpg',
    '/images/aprtment.jpg'
  ]

  return (
    <section className="py-16 bg-white">
      <div className="max-w-[95%] mx-auto px-2 sm:px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
          Testimonials
        </h2>
        
        <div className="max-w-4xl mx-auto">
          {/* Main Testimonial Quote */}
          <div className="bg-gray-50 rounded-2xl p-8 md:p-12 mb-8 relative">
            <div className="absolute top-6 left-6 text-6xl text-[#93c15f]/20 font-serif">"</div>
            <p className="text-xl md:text-2xl text-gray-700 leading-relaxed relative z-10 italic">
              {testimonials[0].text}
            </p>
            <div className="mt-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gray-300 overflow-hidden">
                <img
                  src={profileImages[0]}
                  alt={testimonials[0].author}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="font-semibold text-gray-900">{testimonials[0].author}</p>
                <p className="text-sm text-gray-600">{testimonials[0].role}</p>
              </div>
            </div>
          </div>
          
          {/* Profile Pictures Row */}
          <div className="flex justify-center items-center gap-4 flex-wrap">
            {profileImages.map((image, index) => (
              <div
                key={index}
                className="w-16 h-16 rounded-full overflow-hidden border-4 border-white shadow-md hover:scale-110 transition-transform cursor-pointer"
              >
                <img
                  src={image}
                  alt={`Testimonial ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials

