'use client'

import { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { Search, Map, List, SlidersHorizontal, ChevronDown, Heart, Share2, Phone, Mail, MessageCircle } from 'lucide-react'
import Link from 'next/link'
import propertiesData from '../data/properties.json'

interface Property {
  id: number
  name: string
  location: string
  city: string
  price: string
  image: string
  type?: string
  deliveryDate?: string
  beds?: number
  baths?: number
  sqft?: number
  propertyType?: string
}

export default function BuyPage() {
  const [properties, setProperties] = useState<Property[]>(propertiesData.properties)
  const [filteredProperties, setFilteredProperties] = useState<Property[]>(propertiesData.properties)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedPropertyType, setSelectedPropertyType] = useState<string>('Any')
  const [selectedBeds, setSelectedBeds] = useState<string>('Any')
  const [selectedPriceRange, setSelectedPriceRange] = useState<string>('Any')
  const [sortBy, setSortBy] = useState<string>('Featured')
  const [showMap, setShowMap] = useState(false)
  const [showFilters, setShowFilters] = useState(false)

  // Property type counts
  const propertyTypeCounts = {
    'Apartments': filteredProperties.filter(p => p.propertyType === 'Apartment' || !p.propertyType).length,
    'Villas': filteredProperties.filter(p => p.propertyType === 'Villa').length,
    'Townhouses': filteredProperties.filter(p => p.propertyType === 'Townhouse').length,
    'Land': filteredProperties.filter(p => p.propertyType === 'Land').length,
    'Duplexes': filteredProperties.filter(p => p.propertyType === 'Duplex').length,
    'Penthouses': filteredProperties.filter(p => p.propertyType === 'Penthouse').length,
  }

  // Apply filters
  useEffect(() => {
    let filtered = [...properties]

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.city.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    // Property type filter
    if (selectedPropertyType !== 'Any') {
      filtered = filtered.filter(p => {
        const type = p.propertyType || 'Apartment'
        return type.toLowerCase() === selectedPropertyType.toLowerCase()
      })
    }

    // Beds filter
    if (selectedBeds !== 'Any') {
      const bedsNum = parseInt(selectedBeds)
      filtered = filtered.filter(p => (p.beds || 0) >= bedsNum)
    }

    // Price range filter
    if (selectedPriceRange !== 'Any') {
      // Simplified price filtering - can be enhanced
      filtered = filtered.filter(p => {
        const price = parseInt(p.price.replace(/[^\d]/g, ''))
        if (selectedPriceRange === 'Under 15M') return price < 15000000
        if (selectedPriceRange === '15M - 25M') return price >= 15000000 && price < 25000000
        if (selectedPriceRange === '25M - 35M') return price >= 25000000 && price < 35000000
        if (selectedPriceRange === '35M+') return price >= 35000000
        return true
      })
    }

    // Sort
    if (sortBy === 'Price: Low to High') {
      filtered.sort((a, b) => {
        const priceA = parseInt(a.price.replace(/[^\d]/g, ''))
        const priceB = parseInt(b.price.replace(/[^\d]/g, ''))
        return priceA - priceB
      })
    } else if (sortBy === 'Price: High to Low') {
      filtered.sort((a, b) => {
        const priceA = parseInt(a.price.replace(/[^\d]/g, ''))
        const priceB = parseInt(b.price.replace(/[^\d]/g, ''))
        return priceB - priceA
      })
    }

    setFilteredProperties(filtered)
  }, [searchQuery, selectedPropertyType, selectedBeds, selectedPriceRange, sortBy, properties])

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Header Section */}
      <div className="bg-white border-b pt-24 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Properties for sale in Sri Lanka
          </h1>
          <p className="text-gray-600 text-lg">
            {filteredProperties.length.toLocaleString()} properties
          </p>
        </div>
      </div>

      {/* Search and Filter Bar */}
      <div className="bg-white border-b sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search Input */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search by location, property name, or city..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>

            {/* Filters */}
            <div className="flex gap-2 flex-wrap">
              <select
                value={selectedPropertyType}
                onChange={(e) => setSelectedPropertyType(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option>Any</option>
                <option>Apartment</option>
                <option>Villa</option>
                <option>Townhouse</option>
                <option>Land</option>
                <option>Duplex</option>
                <option>Penthouse</option>
              </select>

              <select
                value={selectedBeds}
                onChange={(e) => setSelectedBeds(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option>Any</option>
                <option>1</option>
                <option>2</option>
                <option>3</option>
                <option>4</option>
                <option>5+</option>
              </select>

              <select
                value={selectedPriceRange}
                onChange={(e) => setSelectedPriceRange(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option>Any</option>
                <option>Under 15M</option>
                <option>15M - 25M</option>
                <option>25M - 35M</option>
                <option>35M+</option>
              </select>

              <button
                onClick={() => setShowFilters(!showFilters)}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2"
              >
                <SlidersHorizontal className="h-4 w-4" />
                More Filters
              </button>

              <div className="flex gap-2">
                <button
                  onClick={() => setShowMap(!showMap)}
                  className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-colors ${
                    showMap ? 'bg-primary-500 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {showMap ? <List className="h-4 w-4" /> : <Map className="h-4 w-4" />}
                  {showMap ? 'List View' : 'Map View'}
                </button>
              </div>
            </div>
          </div>

          {/* Sort and View Options */}
          <div className="flex justify-between items-center mt-4">
            <div className="flex gap-4 items-center">
              <span className="text-sm text-gray-600">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-1 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option>Featured</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Newest First</option>
              </select>
            </div>
            <button className="text-sm text-primary-500 hover:text-primary-600 font-medium">
              Create alert
            </button>
          </div>
        </div>
      </div>

      {/* Property Type Filters */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap gap-4">
            {Object.entries(propertyTypeCounts).map(([type, count]) => (
              <button
                key={type}
                onClick={() => setSelectedPropertyType(type === 'Apartments' ? 'Apartment' : type)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedPropertyType === (type === 'Apartments' ? 'Apartment' : type)
                    ? 'bg-primary-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {type} ({count})
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {showMap ? (
          <div className="bg-gray-200 rounded-lg h-[600px] flex items-center justify-center">
            <div className="text-center">
              <Map className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">Map view coming soon</p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProperties.map((property) => (
              <Link key={property.id} href={`/property/${property.id}`}>
                <PropertyCard property={property} />
              </Link>
            ))}
          </div>
        )}

        {filteredProperties.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-600 text-lg">No properties found matching your criteria.</p>
            <button
              onClick={() => {
                setSearchQuery('')
                setSelectedPropertyType('Any')
                setSelectedBeds('Any')
                setSelectedPriceRange('Any')
              }}
              className="mt-4 text-primary-500 hover:text-primary-600 font-medium"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>

      <Footer />
    </main>
  )
}

function PropertyCard({ property }: { property: Property }) {
  const [isFavorite, setIsFavorite] = useState(false)

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer">
      <div className="relative">
        <img
          src={property.image}
          alt={property.name}
          className="w-full h-64 object-cover"
        />
        {property.type === 'new-project' && (
          <span className="absolute top-4 left-4 bg-primary-500 text-white px-3 py-1 rounded-full text-xs font-medium">
            Off-plan
          </span>
        )}
        <button
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
            setIsFavorite(!isFavorite)
          }}
          className="absolute top-4 right-4 bg-white rounded-full p-2 hover:bg-gray-100 transition-colors z-10"
        >
          <Heart className={`h-5 w-5 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
        </button>
      </div>

      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-1">{property.name}</h3>
            <p className="text-sm text-gray-600">{property.location}, {property.city}</p>
          </div>
          <button 
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
            }}
            className="text-gray-400 hover:text-gray-600 z-10"
          >
            <Share2 className="h-5 w-5" />
          </button>
        </div>

        {property.deliveryDate && (
          <p className="text-sm text-primary-600 font-medium mb-2">
            Delivery Date: {property.deliveryDate}
          </p>
        )}

        <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
          {property.beds && <span>{property.beds} Bed</span>}
          {property.baths && <span>{property.baths} Bath</span>}
          {property.sqft && <span>{property.sqft} sqft</span>}
        </div>

        <div className="flex justify-between items-center pt-3 border-t">
          <div>
            <p className="text-2xl font-bold text-gray-900">{property.price}</p>
            {property.type === 'new-project' && (
              <p className="text-xs text-gray-500 mt-1">Payment Plan Available</p>
            )}
          </div>
        </div>

        <div className="flex gap-2 mt-4" onClick={(e) => e.stopPropagation()}>
          <button 
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
            }}
            className="flex-1 bg-primary-500 hover:bg-primary-600 text-white font-medium px-4 py-2 rounded-lg transition-colors flex items-center justify-center gap-2 z-10"
          >
            <Phone className="h-4 w-4" />
            Call
          </button>
          <button 
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
            }}
            className="flex-1 border border-primary-500 text-primary-500 hover:bg-primary-50 font-medium px-4 py-2 rounded-lg transition-colors flex items-center justify-center gap-2 z-10"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </button>
          <button 
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
            }}
            className="border border-gray-300 text-gray-700 hover:bg-gray-50 font-medium px-4 py-2 rounded-lg transition-colors z-10"
          >
            <Mail className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

