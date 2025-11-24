'use client'

import React from 'react'

const CityMap = ({ city }) => {
  // City coordinates and embed URLs for map embedding
  const cityMapData = {
    Nairobi: {
      embedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127641.85032728765!2d36.64953700585937!3d-1.2863890850040388!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f1172d84d49a7%3A0xf7cf0254b297924c!2sNairobi%2C%20Kenya!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus'
    },
    Mombasa: {
      embedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127580.25940981956!2d39.6282940671875!3d-4.043477100000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x184012e78e2b3d8b%3A0x769bf5c83d42e9a4!2sMombasa%2C%20Kenya!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus'
    },
    Kisumu: {
      embedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127600.23690072053!2d34.6617134!3d-0.1022136!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182aa69e7c5f0d55%3A0x4c3d0e2c9f4a4b4b!2sKisumu%2C%20Kenya!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus'
    },
    Nakuru: {
      embedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127578.8763456789!2d36.0700109!3d-0.3030986!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182a5c5b0a7a7a7a%3A0x5c5b0a7a7a7a7a7a!2sNakuru%2C%20Kenya!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus'
    },
  }

  const mapData = cityMapData[city?.name] || cityMapData.Nairobi

  return (
    <div className="relative w-full h-full">
      {/* Map */}
      <iframe
        width="100%"
        height="100%"
        style={{ border: 0 }}
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        src={mapData.embedUrl}
        title={`${city?.name || 'City'} Map`}
        className="w-full h-full"
      />

      {/* City Name Badge */}
      {city && (
        <div className="absolute bottom-8 left-8 z-50 bg-white/90 backdrop-blur-sm rounded-lg shadow-lg px-6 py-4">
          <h2 className="text-2xl font-bold text-gray-900">{city.name}</h2>
          <p className="text-gray-600">{city.properties} Properties Available</p>
        </div>
      )}
    </div>
  )
}

export default CityMap

