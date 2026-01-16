'use client'

import { useState, useRef, useEffect } from 'react'
import { Star, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react'

// Sample agent data
const agents = [
  {
    id: 1,
    name: 'John Perera',
    rating: 4.8,
    reviews: 142,
    propertiesCount: 74,
    priceRange: 'LKR 5M - 45M',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    specialties: 'Luxury Properties, Commercial'
  },
  {
    id: 2,
    name: 'Sarah Fernando',
    rating: 4.6,
    reviews: 98,
    propertiesCount: 56,
    priceRange: 'LKR 8M - 35M',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face',
    specialties: 'Residential, Apartments'
  },
  {
    id: 3,
    name: 'Michael Silva',
    rating: 4.9,
    reviews: 203,
    propertiesCount: 112,
    priceRange: 'LKR 12M - 80M',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    specialties: 'Investment Properties, Land'
  },
  {
    id: 4,
    name: 'Priya Weerasinghe',
    rating: 4.7,
    reviews: 87,
    propertiesCount: 63,
    priceRange: 'LKR 6M - 40M',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    specialties: 'Villas, Beach Properties'
  },
  {
    id: 5,
    name: 'David Ranasinghe',
    rating: 4.5,
    reviews: 76,
    propertiesCount: 48,
    priceRange: 'LKR 10M - 50M',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    specialties: 'Commercial, Office Spaces'
  },
  {
    id: 6,
    name: 'Amara Jayasuriya',
    rating: 4.8,
    reviews: 156,
    propertiesCount: 89,
    priceRange: 'LKR 15M - 60M',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
    specialties: 'Luxury Apartments, Penthouses'
  }
]

export default function Localities() {
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const [touchStart, setTouchStart] = useState<number | null>(null)
  const [touchEnd, setTouchEnd] = useState<number | null>(null)

  // Minimum swipe distance (in px)
  const minSwipeDistance = 50

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -400, behavior: 'smooth' })
    }
  }

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 400, behavior: 'smooth' })
    }
  }

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null)
    setTouchStart(e.targetTouches[0].clientX)
  }

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX)
  }

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return
    
    const distance = touchStart - touchEnd
    const isLeftSwipe = distance > minSwipeDistance
    const isRightSwipe = distance < -minSwipeDistance

    if (isLeftSwipe) {
      scrollRight()
    }
    if (isRightSwipe) {
      scrollLeft()
    }
  }

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-0">
          {/* Left Panel - Static Information */}
          <div className="lg:w-1/3 bg-gradient-to-br from-primary-400 to-primary-600 p-8 lg:p-12 rounded-2xl lg:rounded-none lg:rounded-l-2xl relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4">
                Explore
              </h2>
              <div className="mb-6">
                <p className="text-xl md:text-2xl font-semibold text-white mb-2">
                  Sri Lanka's leading
                </p>
                <p className="text-xl md:text-2xl font-semibold text-white">
                  real estate{' '}
                  <span className="relative inline-block">
                    agents
                    <span className="absolute bottom-0 left-0 w-full h-1 bg-primary-200"></span>
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* Right Panel - Scrollable Cards */}
          <div className="lg:w-2/3 relative">
            <div
              ref={scrollContainerRef}
              onTouchStart={onTouchStart}
              onTouchMove={onTouchMove}
              onTouchEnd={onTouchEnd}
              className="flex gap-6 overflow-x-auto pb-4 scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
            >
              {agents.map((agent) => (
                <div
                  key={agent.id}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 flex-shrink-0 w-80 overflow-hidden"
                >
                  {/* Card Content */}
                  <div className="p-6 relative">
                    {/* Agent Name with Link Icon */}
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                        {agent.name}
                        <ExternalLink className="h-4 w-4 text-gray-400" />
                      </h3>
                    </div>

                    {/* Price Range */}
                    <p className="text-sm text-gray-600 mb-3">
                      {agent.priceRange}
                    </p>

                    {/* Rating and Reviews */}
                    <div className="flex items-center gap-2 mb-6">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium text-gray-900">{agent.rating}</span>
                      </div>
                      <span className="text-sm text-gray-500">{agent.reviews} Reviews</span>
                    </div>

                    {/* Agent Image - Circular, overlapping bottom section */}
                    <div className="relative mb-4">
                      <div className="flex justify-center">
                        <img
                          src={agent.image}
                          alt={agent.name}
                          className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-md relative z-10"
                        />
                      </div>
                    </div>

                    {/* CTA Section - Primary background */}
                    <div className="bg-gradient-to-br from-primary-400 to-primary-600 rounded-xl p-4 -mt-12 pt-16">
                      <a
                        href="#"
                        className="text-white hover:text-primary-50 font-semibold text-sm flex items-center justify-center gap-2"
                      >
                        {agent.propertiesCount} Properties for Sale →
                      </a>
                    </div>
                  </div>
                </div>
              ))}

              {/* Explore More Card */}
              <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 flex-shrink-0 w-80 overflow-hidden">
                <div className="p-6 relative h-full flex flex-col items-center justify-center min-h-[360px]">
                  <div className="text-center mb-6">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#2ECC71] to-emerald-600 flex items-center justify-center mx-auto mb-4">
                      <ChevronRight className="h-10 w-10 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      Explore More
                    </h3>
                    <p className="text-sm text-gray-600 mb-6">
                      Discover more real estate agents
                    </p>
                  </div>

                  {/* CTA Section - Electric green background */}
                  <div className="bg-gradient-to-br from-[#2ECC71] to-emerald-600 rounded-xl p-4 w-full mt-auto">
                    <a
                      href="/agents"
                      className="text-white hover:text-gray-100 font-semibold text-sm flex items-center justify-center gap-2"
                    >
                      Explore More Agents →
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Left Scroll Button */}
            <button
              onClick={scrollLeft}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 z-10"
              aria-label="Scroll left"
            >
              <ChevronLeft className="h-6 w-6 text-[#2ECC71]" />
            </button>

            {/* Right Scroll Button */}
            <button
              onClick={scrollRight}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 z-10"
              aria-label="Scroll right"
            >
              <ChevronRight className="h-6 w-6 text-[#2ECC71]" />
            </button>
          </div>
        </div>
      </div>

    </section>
  )
}
