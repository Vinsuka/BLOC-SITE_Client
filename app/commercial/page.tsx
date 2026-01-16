'use client'

import { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { Search, Map, List, SlidersHorizontal, Heart, Share2, Phone, Mail, MessageCircle, Building2 } from 'lucide-react'
import Link from 'next/link'
import propertiesData from '../data/properties.json'

interface CommercialProperty {
  id: number
  name: string
  location: string
  city: string
  price: string
  monthlyRent?: string
  image: string
  type?: string
  propertyType?: string
  size?: number
  sqft?: number
  commercialType?: string
  parking?: number
  floors?: number
}

export default function CommercialPage() {
  const [properties, setProperties] = useState<CommercialProperty[]>(generateCommercialProperties())
  const [filteredProperties, setFilteredProperties] = useState<CommercialProperty[]>(generateCommercialProperties())
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedPropertyType, setSelectedPropertyType] = useState<string>('Any')
  const [selectedCommercialType, setSelectedCommercialType] = useState<string>('Any')
  const [selectedPriceRange, setSelectedPriceRange] = useState<string>('Any')
  const [sortBy, setSortBy] = useState<string>('Featured')
  const [showMap, setShowMap] = useState(false)
  const [showFilters, setShowFilters] = useState(false)

  // Generate commercial properties
  function generateCommercialProperties(): CommercialProperty[] {
    const commercialTypes = ['Office', 'Retail', 'Warehouse', 'Land', 'Mixed Use', 'Showroom']
    
    return propertiesData.properties.map((prop, index) => ({
      ...prop,
      commercialType: commercialTypes[index % commercialTypes.length],
      size: prop.sqft || Math.floor(Math.random() * 5000) + 1000,
      sqft: prop.sqft || Math.floor(Math.random() * 5000) + 1000,
      parking: Math.floor(Math.random() * 20) + 5,
      floors: Math.floor(Math.random() * 5) + 1,
      monthlyRent: prop.type === 'featured' ? calculateMonthlyRent(prop.price) : undefined,
    }))
    .concat([
      {
        id: 201,
        name: 'Business Tower Colombo',
        location: 'Colombo 03',
        city: 'Colombo',
        price: 'LKR 150M',
        monthlyRent: 'LKR 1.2M',
        image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=300&fit=crop',
        propertyType: 'Office',
        commercialType: 'Office',
        size: 15000,
        sqft: 15000,
        parking: 50,
        floors: 12,
      },
      {
        id: 202,
        name: 'Retail Plaza Galle',
        location: 'Galle Fort',
        city: 'Galle',
        price: 'LKR 85M',
        monthlyRent: 'LKR 650K',
        image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop',
        propertyType: 'Retail',
        commercialType: 'Retail',
        size: 8000,
        sqft: 8000,
        parking: 30,
        floors: 3,
      },
      {
        id: 203,
        name: 'Industrial Warehouse Kandy',
        location: 'Kandy Industrial Zone',
        city: 'Kandy',
        price: 'LKR 45M',
        monthlyRent: 'LKR 350K',
        image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400&h=300&fit=crop',
        propertyType: 'Warehouse',
        commercialType: 'Warehouse',
        size: 25000,
        sqft: 25000,
        parking: 20,
        floors: 1,
      },
      {
        id: 204,
        name: 'Commercial Land Plot',
        location: 'Colombo 05',
        city: 'Colombo',
        price: 'LKR 120M',
        image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=300&fit=crop',
        propertyType: 'Land',
        commercialType: 'Land',
        size: 50000,
        sqft: 50000,
      },
      {
        id: 205,
        name: 'Showroom Complex',
        location: 'Colombo 07',
        city: 'Colombo',
        price: 'LKR 95M',
        monthlyRent: 'LKR 750K',
        image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&h=300&fit=crop',
        propertyType: 'Showroom',
        commercialType: 'Showroom',
        size: 12000,
        sqft: 12000,
        parking: 40,
        floors: 2,
      },
      {
        id: 206,
        name: 'Mixed Use Development',
        location: 'Colombo 04',
        city: 'Colombo',
        price: 'LKR 200M',
        monthlyRent: 'LKR 1.5M',
        image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=400&h=300&fit=crop',
        propertyType: 'Mixed Use',
        commercialType: 'Mixed Use',
        size: 30000,
        sqft: 30000,
        parking: 100,
        floors: 8,
      },
    ])
  }

  function calculateMonthlyRent(buyPrice: string): string {
    const price = parseInt(buyPrice.replace(/[^\d]/g, ''))
    // Commercial rent: 0.8% of purchase price per month
    const monthly = Math.floor(price * 0.008 / 1000) * 1000
    if (monthly >= 1000000) {
      return `LKR ${(monthly / 1000000).toFixed(1)}M`
    }
    return `LKR ${(monthly / 1000).toFixed(0)}K`
  }

  // Property type counts
  const propertyTypeCounts = {
    'Office': filteredProperties.filter(p => p.commercialType === 'Office').length,
    'Retail': filteredProperties.filter(p => p.commercialType === 'Retail').length,
    'Warehouse': filteredProperties.filter(p => p.commercialType === 'Warehouse').length,
    'Land': filteredProperties.filter(p => p.commercialType === 'Land').length,
    'Showroom': filteredProperties.filter(p => p.commercialType === 'Showroom').length,
    'Mixed Use': filteredProperties.filter(p => p.commercialType === 'Mixed Use').length,
  }

  // Apply filters
  useEffect(() => {
    let filtered = [...properties]

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.commercialType?.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    // Commercial type filter
    if (selectedCommercialType !== 'Any') {
      filtered = filtered.filter(p => p.commercialType === selectedCommercialType)
    }

    // Property type filter (for buy/rent)
    if (selectedPropertyType !== 'Any') {
      if (selectedPropertyType === 'For Sale') {
        filtered = filtered.filter(p => !p.monthlyRent)
      } else if (selectedPropertyType === 'For Rent') {
        filtered = filtered.filter(p => p.monthlyRent)
      }
    }

    // Price range filter
    if (selectedPriceRange !== 'Any') {
      filtered = filtered.filter(p => {
        const price = p.monthlyRent 
          ? parseRentPrice(p.monthlyRent)
          : parseInt(p.price.replace(/[^\d]/g, ''))
        
        if (selectedPriceRange === 'Under 50M') return price < 50000000
        if (selectedPriceRange === '50M - 100M') return price >= 50000000 && price < 100000000
        if (selectedPriceRange === '100M - 200M') return price >= 100000000 && price < 200000000
        if (selectedPriceRange === '200M+') return price >= 200000000
        return true
      })
    }

    // Sort
    if (sortBy === 'Price: Low to High') {
      filtered.sort((a, b) => {
        const priceA = a.monthlyRent 
          ? parseRentPrice(a.monthlyRent)
          : parseInt(a.price.replace(/[^\d]/g, ''))
        const priceB = b.monthlyRent 
          ? parseRentPrice(b.monthlyRent)
          : parseInt(b.price.replace(/[^\d]/g, ''))
        return priceA - priceB
      })
    } else if (sortBy === 'Price: High to Low') {
      filtered.sort((a, b) => {
        const priceA = a.monthlyRent 
          ? parseRentPrice(a.monthlyRent)
          : parseInt(a.price.replace(/[^\d]/g, ''))
        const priceB = b.monthlyRent 
          ? parseRentPrice(b.monthlyRent)
          : parseInt(b.price.replace(/[^\d]/g, ''))
        return priceB - priceA
      })
    }

    setFilteredProperties(filtered)
  }, [searchQuery, selectedPropertyType, selectedCommercialType, selectedPriceRange, sortBy, properties])

  function parseRentPrice(price: string): number {
    if (price.includes('M')) {
      return parseFloat(price.replace(/[^\d.]/g, '')) * 1000000
    }
    return parseFloat(price.replace(/[^\d.]/g, '')) * 1000
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Header Section */}
      <div className="bg-white border-b pt-24 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Commercial properties in Sri Lanka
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
                <option>For Sale</option>
                <option>For Rent</option>
              </select>

              <select
                value={selectedCommercialType}
                onChange={(e) => setSelectedCommercialType(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option>Any</option>
                <option>Office</option>
                <option>Retail</option>
                <option>Warehouse</option>
                <option>Land</option>
                <option>Showroom</option>
                <option>Mixed Use</option>
              </select>

              <select
                value={selectedPriceRange}
                onChange={(e) => setSelectedPriceRange(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option>Any</option>
                <option>Under 50M</option>
                <option>50M - 100M</option>
                <option>100M - 200M</option>
                <option>200M+</option>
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
                onClick={() => setSelectedCommercialType(type)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedCommercialType === type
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
                <CommercialPropertyCard property={property} />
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
                setSelectedCommercialType('Any')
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

function CommercialPropertyCard({ property }: { property: CommercialProperty }) {
  const [isFavorite, setIsFavorite] = useState(false)

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer">
      <div className="relative">
        <img
          src={property.image}
          alt={property.name}
          className="w-full h-64 object-cover"
        />
        {property.commercialType && (
          <span className="absolute top-4 left-4 bg-primary-500 text-white px-3 py-1 rounded-full text-xs font-medium">
            {property.commercialType}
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

        <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
          {property.sqft && (
            <span className="flex items-center gap-1">
              <Building2 className="h-4 w-4" />
              {property.sqft.toLocaleString()} sqft
            </span>
          )}
          {property.floors && (
            <span>{property.floors} Floor{property.floors !== 1 ? 's' : ''}</span>
          )}
          {property.parking && (
            <span>{property.parking} Parking</span>
          )}
        </div>

        <div className="flex justify-between items-center pt-3 border-t mb-3">
          <div>
            {property.monthlyRent ? (
              <>
                <p className="text-2xl font-bold text-gray-900">{property.monthlyRent}</p>
                <p className="text-xs text-gray-500 mt-1">per month</p>
              </>
            ) : (
              <>
                <p className="text-2xl font-bold text-gray-900">{property.price}</p>
                <p className="text-xs text-gray-500 mt-1">For Sale</p>
              </>
            )}
          </div>
        </div>

        <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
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


