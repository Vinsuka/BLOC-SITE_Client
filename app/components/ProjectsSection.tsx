'use client'

import { useState } from 'react'
import { MessageCircle } from 'lucide-react'
import propertiesData from '../data/properties.json'

const cities = ['Colombo', 'Galle', 'Kandy', 'Negombo', 'Jaffna']

export default function ProjectsSection() {
  const [activeCity, setActiveCity] = useState('Colombo')
  
  const filteredProperties = propertiesData.properties.filter(
    property => property.type === 'new-project' && property.city === activeCity
  )

  const handleWhatsApp = (propertyName: string) => {
    const message = `Hi, I'm interested in ${propertyName}. Can you provide more details?`
    const whatsappUrl = `https://wa.me/94771234567?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Explore new projects in Sri Lanka
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover the latest off-plan properties and be informed about upcoming developments.
          </p>
        </div>

        {/* City Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {cities.map((city) => (
            <button
              key={city}
              onClick={() => setActiveCity(city)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeCity === city
                  ? 'bg-primary-500 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {city}
            </button>
          ))}
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredProperties.map((property) => (
            <div
              key={property.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden card-hover"
            >
              <div className="relative">
                <img
                  src={property.image}
                  alt={property.name}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-3 left-3 bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs font-medium">
                  Off-Plan
                </div>
                <div className="absolute top-3 right-3 bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs font-medium">
                  Delivery: {property.deliveryDate}
                </div>
                <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm rounded px-2 py-1 text-xs font-bold text-gray-900">
                  BLOC
                </div>
              </div>
              
              <div className="p-4">
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">
                  {property.name}
                </h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  {property.location}
                </p>
                
                <div className="space-y-2 mb-4">
                  <div className="text-sm text-gray-500">
                    1-3 Beds
                  </div>
                  <div className="text-lg font-bold text-gray-900">
                    Launch price: {property.price}
                  </div>
                  <div className="text-xs text-gray-500">
                    Payment Plan: 10/90
                  </div>
                </div>

                <button
                  onClick={() => handleWhatsApp(property.name)}
                  className="w-full border-2 border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white font-medium px-4 py-2 rounded-lg transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </button>
                
                <div className="text-xs text-gray-500 mt-2">
                  Last contacted: {new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* See All Projects Link */}
        <div className="text-center">
          <a
            href="#all-projects"
            className="inline-flex items-center text-primary-500 hover:text-primary-600 font-medium transition-colors duration-300"
          >
            See all new projects
            <svg className="ml-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}


