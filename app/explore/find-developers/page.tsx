'use client'

import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import { Building2, Search, Star, Phone, MessageCircle, MapPin } from 'lucide-react'
import { useState } from 'react'

export default function FindDevelopersPage() {
  const [searchQuery, setSearchQuery] = useState('')

  const developers = [
    {
      id: 1,
      name: 'Emaar Properties',
      rating: 4.9,
      projects: 45,
      location: 'Colombo',
      specialties: ['Luxury Residences', 'Commercial'],
      phone: '+94 11 123 4567',
      logo: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=100&h=100&fit=crop',
    },
    {
      id: 2,
      name: 'Damac Properties',
      rating: 4.8,
      projects: 32,
      location: 'Galle',
      specialties: ['Villas', 'Residential'],
      phone: '+94 11 234 5678',
      logo: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=100&h=100&fit=crop',
    },
    {
      id: 3,
      name: 'Sobha Realty',
      rating: 4.7,
      projects: 28,
      location: 'Kandy',
      specialties: ['Mixed Use', 'Commercial'],
      phone: '+94 11 345 6789',
      logo: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=100&h=100&fit=crop',
    },
  ]

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Find Developers</h1>
          <p className="text-lg text-gray-600 mb-8">
            Discover trusted property developers and their projects.
          </p>

          {/* Search Bar */}
          <div className="mb-8">
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search by developer name or location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </div>

          {/* Developers Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {developers.map((developer) => (
              <div key={developer.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-200 flex items-center justify-center">
                    <Building2 className="h-8 w-8 text-primary-500" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{developer.name}</h3>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                      <span className="text-sm font-medium text-gray-700">{developer.rating}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                  <MapPin className="h-4 w-4" />
                  <span>{developer.location}</span>
                </div>
                <p className="text-sm text-gray-600 mb-3">{developer.projects} Active Projects</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {developer.specialties.map((specialty, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-primary-50 text-primary-600 text-xs rounded"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <button className="flex-1 bg-primary-500 hover:bg-primary-600 text-white font-medium px-4 py-2 rounded-lg flex items-center justify-center gap-2 text-sm">
                    <Phone className="h-4 w-4" />
                    Call
                  </button>
                  <button className="flex-1 border border-primary-500 text-primary-500 hover:bg-primary-50 font-medium px-4 py-2 rounded-lg flex items-center justify-center gap-2 text-sm">
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}


