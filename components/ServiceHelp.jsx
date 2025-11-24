'use client'

import React from 'react'
import { Home, TrendingUp, Handshake, ArrowRight, MapPin, ShieldCheck, Sparkles } from 'lucide-react'

const ServiceHelp = () => {
  const services = [
    {
      icon: Handshake,
      title: 'Landlord Support Hub',
      description: 'Professional tenant sourcing, verified screening, and end-to-end management that keeps your units occupied.',
      buttonText: 'Find a Tenant',
      badge: 'Landlords'
    },
    {
      icon: Home,
      title: 'Tenant Matchmaking',
      description: 'Personalized recommendations, flexible search filters, and guided tours to help you move in faster.',
      buttonText: 'Search Rentals',
      badge: 'Tenants'
    },
    {
      icon: TrendingUp,
      title: 'Smart Market Insights',
      description: 'Pricing intel, neighborhood demand data, and performance dashboards to grow your rental portfolio.',
      buttonText: 'View Insights',
      badge: 'Investors'
    }
  ]

  const journeySteps = [
    {
      icon: MapPin,
      title: 'Share Your Goals',
      text: 'Tell us the area, budget, or target tenant profile.',
      color: 'from-[#93c15f]/15 to-transparent'
    },
    {
      icon: ShieldCheck,
      title: 'Get Curated Matches',
      text: 'We surface verified listings and ready tenants.',
      color: 'from-[#718ba1]/15 to-transparent'
    },
    {
      icon: Sparkles,
      title: 'Move With Confidence',
      text: 'Digital paperwork, expert support, and smooth move-ins.',
      color: 'from-[#f5b7b1]/20 to-transparent'
    }
  ]

  const stats = [
    { label: 'Average time to tenant placement', value: '10 days' },
    { label: 'Verified listings curated monthly', value: '450+' },
    { label: 'Customer satisfaction score', value: '4.9/5' }
  ]

  return (
    <section className="relative py-20 bg-gradient-to-br from-[#f3faf2] via-white to-[#eef3ff] overflow-hidden">
      {/* Animated Background Textures */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Animated Gradient Orbs */}
        <div className="absolute -top-16 right-10 w-72 h-72 bg-gradient-to-br from-[#93c15f]/25 to-transparent blur-3xl animate-pulse-slow" 
             style={{ animation: 'float 20s ease-in-out infinite' }} />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-[#718ba1]/25 to-transparent blur-3xl animate-pulse-slow"
             style={{ animation: 'float 15s ease-in-out infinite reverse' }} />
        <div className="absolute top-1/2 left-1/3 w-96 h-96 bg-gradient-to-r from-[#f5b7b1]/20 to-transparent blur-3xl"
             style={{ animation: 'float 25s ease-in-out infinite' }} />
        
        {/* Animated Dot Pattern */}
        <div className="absolute inset-0 opacity-30"
             style={{
               backgroundImage: 'radial-gradient(circle, rgba(113,139,161,0.15) 1px, transparent 1px)',
               backgroundSize: '50px 50px',
               animation: 'drift 30s linear infinite'
             }} />
        
        {/* Animated Grid Pattern */}
        <div className="absolute inset-0 opacity-10"
             style={{
               backgroundImage: `
                 linear-gradient(rgba(147,193,95,0.1) 1px, transparent 1px),
                 linear-gradient(90deg, rgba(147,193,95,0.1) 1px, transparent 1px)
               `,
               backgroundSize: '60px 60px',
               animation: 'gridMove 20s linear infinite'
             }} />
        
        {/* Floating Particles */}
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-gradient-to-br from-[#93c15f]/20 to-[#718ba1]/20 blur-xl"
            style={{
              width: `${20 + (i * 15)}px`,
              height: `${20 + (i * 15)}px`,
              left: `${(i * 8) % 100}%`,
              top: `${(i * 12) % 100}%`,
              animation: `float ${15 + (i * 2)}s ease-in-out infinite`,
              animationDelay: `${i * 0.5}s`
            }}
          />
        ))}
        
        {/* Animated Wave Pattern */}
        <div className="absolute bottom-0 left-0 right-0 h-32 opacity-5"
             style={{
               background: 'repeating-linear-gradient(90deg, transparent, transparent 50px, rgba(147,193,95,0.3) 50px, rgba(147,193,95,0.3) 52px)',
               animation: 'waveMove 10s linear infinite'
             }} />
      </div>

      <div className="relative max-w-[95%] mx-auto px-2 sm:px-4">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            See How Rent Mtaani Can Help
          </h2>
          <p className="text-gray-600 mt-4">
            Whether you&apos;re filling units, searching for a new home, or scaling your portfolio, our rental-first platform is designed to keep every step simple, human, and data-backed.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3 mb-12">
          {services.map((service, index) => {
            const IconComponent = service.icon
            return (
              <div
                key={service.title}
                className="relative p-8 rounded-3xl bg-white/90 border border-white shadow-[0_20px_60px_rgba(17,24,39,0.07)] hover:-translate-y-2 transition duration-300 overflow-hidden"
              >
                <div className="absolute inset-0 opacity-40" style={{ backgroundImage: 'radial-gradient(circle at top, rgba(147,193,95,0.12), transparent 55%)' }} />
                <div className="relative">
                  <span className="inline-flex items-center gap-1 px-3 py-1 text-xs font-semibold bg-[#93c15f]/10 text-[#4f6c2c] rounded-full mb-4">
                    {service.badge}
                  </span>
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#93c15f] to-[#6c9a3d] flex items-center justify-center text-white mb-6 shadow-lg">
                    <IconComponent size={28} />
                  </div>
                  <h3 className="text-2xl font-semibold text-gray-900 mb-4">{service.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <button
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gray-900 text-white font-semibold hover:bg-[#6c9a3d] transition shadow-lg shadow-gray-900/10"
                  >
                    {service.buttonText}
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            )
          })}
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div className="bg-white/80 border border-white rounded-3xl p-8 shadow-[0_18px_45px_rgba(15,23,42,0.08)] relative overflow-hidden">
            <div className="absolute inset-x-0 -top-10 h-1 bg-gradient-to-r from-[#93c15f] via-[#6c9a3d] to-[#718ba1] opacity-80" />
            <h4 className="text-xl font-semibold text-gray-900 mb-6">Your guided renting journey</h4>
            <div className="space-y-4">
              {journeySteps.map((step, index) => {
                const IconComponent = step.icon
                return (
                  <div key={step.title} className="flex gap-4">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center text-gray-800`}>
                      <IconComponent size={24} />
                    </div>
                    <div>
                      <p className="text-sm uppercase tracking-wide text-gray-400 font-semibold">Step {index + 1}</p>
                      <h5 className="text-lg font-semibold text-gray-900">{step.title}</h5>
                      <p className="text-gray-600">{step.text}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-2xl bg-white/80 border border-white shadow-lg p-6 text-center">
                <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                <p className="text-xs uppercase tracking-wide text-gray-500 mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ServiceHelp

