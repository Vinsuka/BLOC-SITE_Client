'use client'

import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import { Search, Star, Phone, Mail, MessageCircle, Award, Globe, Languages } from 'lucide-react'
import { useState } from 'react'

export default function FindAgentsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeTab, setActiveTab] = useState<'agents' | 'companies'>('agents')

  const agents = [
    {
      id: 1,
      name: 'Kianoush Darban',
      title: 'Associate Partner',
      isSuperAgent: true,
      rating: 4.9,
      nationality: 'United Kingdom',
      languages: ['English', 'Persian/Farsi'],
      forSale: 32,
      forRent: 14,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    },
    {
      id: 2,
      name: 'Darren Murphy',
      title: 'Partner - Allsopp and Allsopp Real Estate Broker',
      isSuperAgent: true,
      rating: 4.6,
      nationality: 'United Kingdom',
      languages: ['English'],
      forSale: 19,
      forRent: 0,
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    },
    {
      id: 3,
      name: 'Artur Ahmedov',
      title: 'Senior Client Manager',
      isSuperAgent: true,
      rating: 4.0,
      nationality: 'Uzbekistan',
      languages: ['English', 'Russian', 'Uzbek'],
      forSale: 21,
      forRent: 0,
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face',
    },
    {
      id: 4,
      name: 'Jordan Smith',
      title: 'Associate Director',
      isSuperAgent: true,
      rating: 5.0,
      nationality: 'United Kingdom',
      languages: ['English'],
      forSale: 16,
      forRent: 0,
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    },
    {
      id: 5,
      name: 'Zeina Khoury',
      title: 'CEO',
      isSuperAgent: true,
      rating: null,
      nationality: 'Lebanon',
      languages: ['English', 'Arabic'],
      forSale: 10,
      forRent: 6,
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face',
    },
    {
      id: 6,
      name: 'Luke Constantinou',
      title: 'Sales Consultant',
      isSuperAgent: true,
      rating: 4.7,
      nationality: 'United Kingdom',
      languages: ['English'],
      forSale: 9,
      forRent: 0,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    },
    {
      id: 7,
      name: 'Michael Stevens',
      title: 'Associate Director',
      isSuperAgent: true,
      rating: 4.7,
      nationality: 'United Kingdom',
      languages: ['English'],
      forSale: 13,
      forRent: 0,
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face',
    },
    {
      id: 8,
      name: 'Christopher Timoney',
      title: 'Associate Director',
      isSuperAgent: true,
      rating: 4.9,
      nationality: 'Ireland',
      languages: ['English'],
      forSale: 6,
      forRent: 4,
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    },
    {
      id: 9,
      name: 'Darya Grechanik',
      title: 'Property Consultant',
      isSuperAgent: true,
      rating: 4.5,
      nationality: 'Spain',
      languages: ['English', 'Russian', 'Spanish'],
      forSale: 17,
      forRent: 0,
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face',
    },
    {
      id: 10,
      name: 'Manuj Khatwani',
      title: 'Sales Director',
      isSuperAgent: true,
      rating: 4.3,
      nationality: 'India',
      languages: ['English', 'Hindi'],
      forSale: 8,
      forRent: 2,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    },
    {
      id: 11,
      name: 'Fahad Yaqoob',
      title: 'Sales Manager',
      isSuperAgent: true,
      rating: 5.0,
      nationality: 'India',
      languages: ['English', 'Hindi', 'Urdu'],
      forSale: 74,
      forRent: 1,
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    },
    {
      id: 12,
      name: 'Matthew Cooke',
      title: 'CEO',
      isSuperAgent: true,
      rating: 4.9,
      nationality: 'United Kingdom',
      languages: ['English'],
      forSale: 15,
      forRent: 9,
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face',
    },
  ]

  const filteredAgents = agents.filter(agent =>
    agent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    agent.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    agent.nationality.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      {/* Header Section */}
      <div className="bg-white border-b pt-24 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Find your agent to find a home
          </h1>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-4">
            <button
              onClick={() => setActiveTab('agents')}
              className={`px-4 py-3 font-medium text-sm border-b-2 transition-colors ${
                activeTab === 'agents'
                  ? 'border-primary-500 text-primary-500'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Agents
            </button>
            <button
              onClick={() => setActiveTab('companies')}
              className={`px-4 py-3 font-medium text-sm border-b-2 transition-colors ${
                activeTab === 'companies'
                  ? 'border-primary-500 text-primary-500'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Companies
            </button>
          </div>
        </div>
      </div>

      {activeTab === 'agents' && (
        <>
          {/* SuperAgent Section */}
          <div className="bg-primary-50 border-b py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center gap-3 mb-2">
                <Award className="h-6 w-6 text-primary-500" />
                <h2 className="text-2xl font-bold text-gray-900">Find your SuperAgent</h2>
              </div>
              <p className="text-gray-700 max-w-2xl">
                The most responsive agents with up-to-date and improved accuracy on the properties you are searching for.
              </p>
              <button className="mt-4 text-primary-500 hover:text-primary-600 font-medium text-sm">
                Learn more
              </button>
            </div>
          </div>

          {/* Search Bar */}
          <div className="bg-white border-b py-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="relative max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  placeholder="Search agents by name, title, or nationality..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
            </div>
          </div>

          {/* Agents Grid */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredAgents.map((agent) => (
                <div key={agent.id} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-start gap-4 mb-4">
                    <img
                      src={agent.image}
                      alt={agent.name}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-1">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">{agent.name}</h3>
                          <p className="text-sm text-gray-600 mt-1">{agent.title}</p>
                        </div>
                        {agent.isSuperAgent && (
                          <span className="bg-primary-500 text-white text-xs font-medium px-2 py-1 rounded">
                            SuperAgent
                          </span>
                        )}
                      </div>
                      {agent.rating !== null && (
                        <div className="flex items-center gap-1 mt-2">
                          <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                          <span className="text-sm font-medium text-gray-700">{agent.rating}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="space-y-3 border-t pt-4">
                    <div className="flex items-start gap-2">
                      <Globe className="h-4 w-4 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-xs text-gray-500">Nationality:</p>
                        <p className="text-sm text-gray-900">{agent.nationality}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <Languages className="h-4 w-4 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-xs text-gray-500">Languages:</p>
                        <p className="text-sm text-gray-900">{agent.languages.join(', ')}</p>
                      </div>
                    </div>
                    <div className="flex gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">for sale: </span>
                        <span className="font-medium text-gray-900">{agent.forSale}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">for rent: </span>
                        <span className="font-medium text-gray-900">{agent.forRent}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2 mt-4 pt-4 border-t">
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

            {filteredAgents.length === 0 && (
              <div className="text-center py-16">
                <p className="text-gray-600 text-lg">No agents found matching your search.</p>
              </div>
            )}

            {filteredAgents.length > 0 && (
              <div className="text-center mt-8">
                <button className="text-primary-500 hover:text-primary-600 font-medium">
                  View All
                </button>
              </div>
            )}
          </div>
        </>
      )}

      {activeTab === 'companies' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <p className="text-gray-600 text-lg">Companies section coming soon.</p>
          </div>
        </div>
      )}

      <Footer />
    </main>
  )
}
