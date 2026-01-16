'use client'

import { useState } from 'react'
import { Search, MapPin, ChevronDown } from 'lucide-react'

interface HeroSearchProps {
  onSearch: (city: string) => void
}

export default function HeroSearch({ onSearch }: HeroSearchProps) {
  const [searchCity, setSearchCity] = useState('')

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchCity.trim()) {
      onSearch(searchCity.trim())
    }
  }

  return (
    <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/bg.png"
          alt="Luxury real estate"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold mb-8 animate-fade-in">
          Find Your Dream Home
        </h1>
        <p className="text-xl md:text-2xl mb-16 animate-slide-up text-gray-200">
          Discover the best properties in Sri Lanka
        </p>

        {/* Search Form */}
        <form onSubmit={handleSearch} className="animate-slide-up">
          <div className="bg-white rounded-2xl p-3 shadow-2xl max-w-4xl mx-auto flex flex-col lg:flex-row gap-2">
            {/* City Dropdown */}
            <div className="relative flex-1">
              <div className="flex items-center px-4 py-4 text-gray-700 bg-transparent border-none outline-none cursor-pointer">
                <MapPin className="h-5 w-5 text-gray-400 mr-3" />
                <span className="text-sm">Search City</span>
                <ChevronDown className="h-4 w-4 ml-auto" />
              </div>
            </div>

            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search City"
                value={searchCity}
                onChange={(e) => setSearchCity(e.target.value)}
                className="w-full pl-12 pr-4 py-4 text-gray-700 bg-transparent border-none outline-none text-lg"
              />
            </div>

            {/* Search Button */}
            <button
              type="submit"
              className="bg-primary-500 hover:bg-primary-600 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg whitespace-nowrap"
            >
              Search
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}


