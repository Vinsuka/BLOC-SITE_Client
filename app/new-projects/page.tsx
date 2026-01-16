'use client'

import { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { Search, Map, List, SlidersHorizontal, MessageCircle, Building2, ChevronDown } from 'lucide-react'
import Link from 'next/link'
import propertiesData from '../data/properties.json'

interface NewProject {
  id: number
  name: string
  location: string
  city: string
  deliveryDate: string
  price: string
  launchPrice?: string
  image: string
  propertyType?: string
  beds?: string
  baths?: number
  sqft?: number
  developer?: string
  paymentPlan?: string
  constructionProgress?: number
  developerLogo?: string
  hasDeveloperStock?: boolean
}

export default function NewProjectsPage() {
  const [projects, setProjects] = useState<NewProject[]>(generateNewProjects())
  const [filteredProjects, setFilteredProjects] = useState<NewProject[]>(generateNewProjects())
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCity, setSelectedCity] = useState<string>('Any')
  const [selectedPropertyType, setSelectedPropertyType] = useState<string>('Any')
  const [selectedBeds, setSelectedBeds] = useState<string>('Any')
  const [selectedPriceRange, setSelectedPriceRange] = useState<string>('Any')
  const [sortBy, setSortBy] = useState<string>('Featured')
  const [showMap, setShowMap] = useState(false)

  // Generate new projects from existing properties
  function generateNewProjects(): NewProject[] {
    const developers = [
      'Emaar Properties',
      'Damac Properties',
      'Sobha Realty',
      'Nshama',
      'Danube Properties',
      'Meraas Holding',
      'Azizi Developments',
      'BLOC Developers',
    ]

    return propertiesData.properties
      .filter(p => p.type === 'new-project' || !p.type)
      .map((prop, index) => ({
        ...prop,
        developer: developers[index % developers.length],
        launchPrice: prop.price,
        paymentPlan: generatePaymentPlan(),
        constructionProgress: Math.floor(Math.random() * 30) + 1,
        beds: prop.beds ? `${prop.beds}` : undefined,
        hasDeveloperStock: Math.random() > 0.5,
      }))
      .concat([
        {
          id: 101,
          name: 'Grand Marina Residences',
          location: 'Colombo 02',
          city: 'Colombo',
          deliveryDate: 'Q2 2028',
          price: 'LKR 28M',
          launchPrice: 'LKR 28M',
          image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&h=300&fit=crop',
          propertyType: 'Apartment',
          beds: '2 - 4',
          baths: 3,
          sqft: 1500,
          developer: 'Emaar Properties',
          paymentPlan: '10/70/20',
          constructionProgress: 15,
          hasDeveloperStock: true,
        },
        {
          id: 102,
          name: 'Ocean Park Villas',
          location: 'Galle',
          city: 'Galle',
          deliveryDate: 'Q3 2028',
          price: 'LKR 32M',
          launchPrice: 'LKR 32M',
          image: 'https://images.unsplash.com/photo-1600566753190-17f63ba28474?w=400&h=300&fit=crop',
          propertyType: 'Villa',
          beds: '4 - 5',
          baths: 4,
          sqft: 3200,
          developer: 'Damac Properties',
          paymentPlan: '20/50/30',
          constructionProgress: 8,
          hasDeveloperStock: true,
        },
        {
          id: 103,
          name: 'Hilltop Residences',
          location: 'Kandy',
          city: 'Kandy',
          deliveryDate: 'Q1 2029',
          price: 'LKR 24M',
          launchPrice: 'LKR 24M',
          image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop',
          propertyType: 'Apartment',
          beds: '1 - 3',
          baths: 2,
          sqft: 1200,
          developer: 'Sobha Realty',
          paymentPlan: '20/40/40',
          constructionProgress: 5,
          hasDeveloperStock: false,
        },
      ])
  }

  function generatePaymentPlan(): string {
    const plans = ['10/70/20', '20/50/30', '20/40/40', '50/50', '80/20']
    return plans[Math.floor(Math.random() * plans.length)]
  }

  // City counts
  const cityCounts = {
    'Colombo': filteredProjects.filter(p => p.city === 'Colombo').length,
    'Galle': filteredProjects.filter(p => p.city === 'Galle').length,
    'Kandy': filteredProjects.filter(p => p.city === 'Kandy').length,
    'Negombo': filteredProjects.filter(p => p.city === 'Negombo').length,
    'Jaffna': filteredProjects.filter(p => p.city === 'Jaffna').length,
  }

  const projectsWithStock = filteredProjects.filter(p => p.hasDeveloperStock).length

  // Developer counts
  const developerCounts = filteredProjects.reduce((acc, project) => {
    const dev = project.developer || 'Unknown'
    acc[dev] = (acc[dev] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  // Apply filters
  useEffect(() => {
    let filtered = [...projects]

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.developer?.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    // City filter
    if (selectedCity !== 'Any') {
      filtered = filtered.filter(p => p.city === selectedCity)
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
      filtered = filtered.filter(p => {
        if (!p.beds) return false
        const bedsRange = p.beds.includes('-') 
          ? p.beds.split('-').map(s => parseInt(s.trim()))
          : [parseInt(p.beds)]
        return bedsRange.some(b => b >= bedsNum) || (bedsRange[0] && bedsRange[0] >= bedsNum)
      })
    }

    // Price range filter
    if (selectedPriceRange !== 'Any') {
      filtered = filtered.filter(p => {
        const price = parseInt((p.launchPrice || p.price).replace(/[^\d]/g, ''))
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
        const priceA = parseInt((a.launchPrice || a.price).replace(/[^\d]/g, ''))
        const priceB = parseInt((b.launchPrice || b.price).replace(/[^\d]/g, ''))
        return priceA - priceB
      })
    } else if (sortBy === 'Price: High to Low') {
      filtered.sort((a, b) => {
        const priceA = parseInt((a.launchPrice || a.price).replace(/[^\d]/g, ''))
        const priceB = parseInt((b.launchPrice || b.price).replace(/[^\d]/g, ''))
        return priceB - priceA
      })
    }

    setFilteredProjects(filtered)
  }, [searchQuery, selectedCity, selectedPropertyType, selectedBeds, selectedPriceRange, sortBy, projects])

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      {/* Compact Header Section */}
      <div className="bg-white border-b pt-24 pb-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            {filteredProjects.length.toLocaleString()} New Off-Plan Projects in Sri Lanka
          </h1>
          {projectsWithStock > 0 && (
            <p className="text-gray-600">
              {projectsWithStock} projects with developer stock
            </p>
          )}
        </div>
      </div>

      {/* City Breakdown - Prominently Displayed */}
      <div className="bg-gray-50 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap gap-2">
            {Object.entries(cityCounts)
              .filter(([_, count]) => count > 0)
              .map(([city, count]) => (
                <button
                  key={city}
                  onClick={() => setSelectedCity(selectedCity === city ? 'Any' : city)}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    selectedCity === city
                      ? 'bg-primary-500 text-white shadow-md'
                      : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
                  }`}
                >
                  {city} ({count})
                </button>
              ))}
          </div>
        </div>
      </div>

      {/* Compact Filter Bar - Different Style */}
      <div className="bg-white border-b sticky top-16 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex flex-col lg:flex-row gap-3 items-center">
            {/* Compact Search */}
            <div className="flex-1 w-full lg:w-auto relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4 pointer-events-none" />
              <input
                type="text"
                placeholder="Search projects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>

            {/* Compact Filters in Row */}
            <div className="flex gap-2 flex-wrap items-center">
              <select
                value={selectedPropertyType}
                onChange={(e) => setSelectedPropertyType(e.target.value)}
                className="px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white"
              >
                <option>Property type</option>
                <option>Apartment</option>
                <option>Villa</option>
                <option>Townhouse</option>
                <option>Duplex</option>
                <option>Penthouse</option>
              </select>

              <select
                value={selectedBeds}
                onChange={(e) => setSelectedBeds(e.target.value)}
                className="px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white"
              >
                <option>Beds</option>
                <option>1</option>
                <option>2</option>
                <option>3</option>
                <option>4</option>
                <option>5+</option>
              </select>

              <select
                value={selectedPriceRange}
                onChange={(e) => setSelectedPriceRange(e.target.value)}
                className="px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white"
              >
                <option>Price</option>
                <option>Under 15M</option>
                <option>15M - 25M</option>
                <option>25M - 35M</option>
                <option>35M+</option>
              </select>

              <button className="px-3 py-2 text-sm border border-gray-300 rounded-md hover:bg-gray-50 flex items-center gap-1 bg-white">
                <SlidersHorizontal className="h-4 w-4" />
                More Filters
              </button>

              <div className="h-6 w-px bg-gray-300 mx-1" />

              <button className="px-3 py-2 text-sm border border-gray-300 rounded-md hover:bg-gray-50 bg-white">
                Compare
              </button>

              <div className="flex gap-1 ml-2">
                <button
                  onClick={() => setShowMap(!showMap)}
                  className={`px-3 py-2 rounded-md text-sm transition-colors flex items-center gap-1 ${
                    showMap ? 'bg-primary-500 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-300'
                  }`}
                >
                  {showMap ? <List className="h-4 w-4" /> : <Map className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {/* Sort - Right Aligned */}
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600 whitespace-nowrap">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white"
              >
                <option>Featured</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Delivery Date: Earliest</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Projects Grid - Different Layout */}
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
            {filteredProjects.map((project) => (
              <NewProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}

        {filteredProjects.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-600 text-lg">No projects found matching your criteria.</p>
            <button
              onClick={() => {
                setSearchQuery('')
                setSelectedCity('Any')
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

      {/* Projects by Known Developers - Different Style */}
      <div className="bg-gray-50 border-t py-12 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Projects by Known Developers in Sri Lanka
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
            {Object.entries(developerCounts)
              .sort(([, a], [, b]) => b - a)
              .slice(0, 25)
              .map(([developer, count]) => (
                <button
                  key={developer}
                  onClick={() => setSearchQuery(developer)}
                  className="text-left p-3 bg-white border border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all text-sm"
                >
                  <div className="flex items-start gap-2 mb-1">
                    <Building2 className="h-4 w-4 text-primary-500 mt-0.5 flex-shrink-0" />
                    <span className="font-medium text-gray-900 leading-tight">{developer}</span>
                  </div>
                  <p className="text-xs text-gray-600 ml-6">{count} project{count !== 1 ? 's' : ''}</p>
                </button>
              ))}
          </div>
          {Object.keys(developerCounts).length > 25 && (
            <button className="mt-6 text-primary-500 hover:text-primary-600 font-medium text-sm flex items-center gap-1 mx-auto">
              Show more
              <ChevronDown className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      <Footer />
    </main>
  )
}

function NewProjectCard({ project }: { project: NewProject }) {
  function generateSlug(name: string): string {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
  }

  return (
    <Link href={`/new-projects/${generateSlug(project.name)}`}>
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300 hover:border-primary-300 cursor-pointer">
      {/* Image Section */}
      <div className="relative h-56">
        <img
          src={project.image}
          alt={project.name}
          className="w-full h-full object-cover"
        />
        <span className="absolute top-3 left-3 bg-primary-500 text-white px-2.5 py-1 rounded text-xs font-medium">
          Off-plan
        </span>
        {project.constructionProgress && project.constructionProgress > 0 && (
          <div className="absolute bottom-3 left-3 right-3">
            <div className="bg-white/95 backdrop-blur-sm rounded px-2 py-1.5">
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs font-medium text-gray-700">Progress</span>
                <span className="text-xs font-bold text-primary-600">{project.constructionProgress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-1.5">
                <div
                  className="bg-primary-500 h-1.5 rounded-full transition-all"
                  style={{ width: `${project.constructionProgress}%` }}
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className="p-4">
        {/* Developer */}
        {project.developer && (
          <div className="flex items-center gap-1.5 mb-2">
            <Building2 className="h-3.5 w-3.5 text-primary-500" />
            <span className="text-xs font-medium text-gray-600">{project.developer}</span>
          </div>
        )}

        {/* Delivery Date */}
        {project.deliveryDate && (
          <p className="text-xs text-gray-500 mb-2">
            Delivery Date: <span className="font-medium text-gray-700">{project.deliveryDate}</span>
          </p>
        )}

        {/* Project Name & Location */}
        <h3 className="text-lg font-semibold text-gray-900 mb-1 leading-tight">{project.name}</h3>
        <p className="text-xs text-gray-600 mb-3">
          {project.city}, {project.location}
        </p>

        {/* Beds & Property Type */}
        <div className="flex items-center gap-3 text-xs text-gray-600 mb-3">
          {project.beds && (
            <span className="font-medium">
              {project.beds.includes('-') ? project.beds : `${project.beds} Bed${project.beds !== '1' ? 's' : ''}`}
            </span>
          )}
          {project.propertyType && (
            <span className="capitalize text-gray-500">{project.propertyType.toLowerCase()}</span>
          )}
        </div>

        {/* Price Section */}
        <div className="border-t pt-3 mb-3">
          <p className="text-xs text-gray-500 mb-1">Launch price:</p>
          <p className="text-xl font-bold text-gray-900">{project.launchPrice || project.price}</p>
          {project.paymentPlan && (
            <p className="text-xs text-primary-600 mt-1 font-medium">
              Payment Plan: {project.paymentPlan}
            </p>
          )}
        </div>

        {/* WhatsApp Button */}
        <button 
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
          }}
          className="w-full bg-primary-500 hover:bg-primary-600 text-white font-medium px-4 py-2.5 rounded-md transition-colors flex items-center justify-center gap-2 text-sm"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp
        </button>
      </div>
      </div>
    </Link>
  )
}
