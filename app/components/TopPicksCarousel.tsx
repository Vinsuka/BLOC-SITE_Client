'use client'

import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import propertiesData from '../data/properties.json'

// Extended project data with developer information
const projectsData = [
  {
    id: 1,
    developerName: 'Paramount Associates',
    developerLogo: 'https://via.placeholder.com/60/8B5CF6/FFFFFF?text=PA',
    projectName: 'Paramount Luxury Floors',
    location: 'Kadawatha',
    priceRange: 'LKR 28M - 32M',
    propertyType: '3 BHK Apartment',
    specs: '1200 sqft',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&h=400&fit=crop'
  },
  {
    id: 2,
    developerName: 'BLOC Developers',
    developerLogo: 'https://via.placeholder.com/60/2ECC71/FFFFFF?text=BLOC',
    projectName: 'Garden City Apartments',
    location: 'Kandy',
    priceRange: 'LKR 25M - 30M',
    propertyType: '2 BHK Apartment',
    specs: '1000 sqft',
    image: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=600&h=400&fit=crop'
  },
  {
    id: 3,
    developerName: 'Coastal Properties',
    developerLogo: 'https://via.placeholder.com/60/EC4899/FFFFFF?text=CP',
    projectName: 'Coastal Living',
    location: 'Galle',
    priceRange: 'LKR 30M - 35M',
    propertyType: '4 BHK Villa',
    specs: '1800 sqft',
    image: 'https://images.unsplash.com/photo-1600566753190-17f63ba28474?w=600&h=400&fit=crop'
  },
  {
    id: 4,
    developerName: 'Luxury Builders',
    developerLogo: 'https://via.placeholder.com/60/8B5CF6/FFFFFF?text=LB',
    projectName: 'Heritage Homes',
    location: 'Colombo 07',
    priceRange: 'LKR 35M - 40M',
    propertyType: '3 BHK Apartment',
    specs: '1400 sqft',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=400&fit=crop'
  },
  {
    id: 5,
    developerName: 'Modern Construct',
    developerLogo: 'https://via.placeholder.com/60/2ECC71/FFFFFF?text=MC',
    projectName: 'Ocean View Residences',
    location: 'Galle',
    priceRange: 'LKR 18M - 22M',
    propertyType: '2 BHK Apartment',
    specs: '950 sqft',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&h=400&fit=crop'
  },
  {
    id: 6,
    developerName: 'Hill Country Estates',
    developerLogo: 'https://via.placeholder.com/60/EC4899/FFFFFF?text=HCE',
    projectName: 'Hill Country Villas',
    location: 'Kandy',
    priceRange: 'LKR 22M - 28M',
    propertyType: '3 BHK Villa',
    specs: '1600 sqft',
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&h=400&fit=crop'
  }
]

export default function TopPicksCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)

  useEffect(() => {
    if (!isPlaying) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % projectsData.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isPlaying])

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % projectsData.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + projectsData.length) % projectsData.length)
  }

  const handleContact = (projectName: string) => {
    alert(`Contact us about ${projectName}`)
  }

  // Single card view - full width
  const offset = currentIndex * 100

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            New Projects in Sri Lanka
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore the best development projects with us.
          </p>
        </div>

        <div className="relative">
          {/* Carousel Container */}
          <div className="overflow-hidden">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${offset}%)` }}
            >
              {projectsData.map((project, index) => (
                <div 
                  key={project.id} 
                  className="flex-shrink-0 w-full"
                >
                  <div className="bg-white rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden h-full">
                    <div className="flex flex-col md:flex-row h-full min-h-[500px] md:min-h-[550px]">
                      {/* Left Panel - Information with Gradient */}
                      <div className="md:w-1/2 bg-gradient-to-br from-sky-50 via-blue-50 to-cyan-50 p-8 md:p-12 flex flex-col justify-between">
                        <div>
                          {/* Developer Logo and Name */}
                          <div className="flex items-center gap-4 mb-6">
                            <img
                              src={project.developerLogo}
                              alt={project.developerName}
                              className="w-16 h-16 md:w-20 md:h-20 rounded-xl object-cover bg-white shadow-sm"
                            />
                            <div>
                              <div className="font-bold text-gray-900 text-base md:text-lg">
                                {project.developerName}
                              </div>
                              <a 
                                href="#" 
                                className="text-sm text-blue-600 hover:text-blue-700 underline"
                              >
                                View Projects
                              </a>
                            </div>
                          </div>

                          {/* Project Title */}
                          <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-3">
                            {project.projectName}
                          </h3>

                          {/* Location */}
                          <p className="text-gray-600 text-base md:text-lg mb-6">
                            {project.location}
                          </p>

                          {/* Price Range */}
                          <div className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 mb-6">
                            {project.priceRange}
                          </div>

                          {/* Property Type & Specs */}
                          <div className="text-base md:text-lg text-gray-600">
                            {project.propertyType}
                          </div>
                        </div>

                        {/* CTA Button */}
                        <button
                          onClick={() => handleContact(project.projectName)}
                          className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold px-8 py-4 text-lg rounded-xl transition-all duration-300 shadow-md hover:shadow-lg mt-8"
                        >
                          Contact
                        </button>
                      </div>

                      {/* Right Panel - Property Image */}
                      <div className="md:w-1/2 relative h-64 md:h-auto">
                        <img
                          src={project.image}
                          alt={project.projectName}
                          className="w-full h-full object-cover rounded-r-3xl md:rounded-r-[18px]"
                        />
                        {/* Pause/Play Button */}
                        {index === currentIndex && (
                          <button
                            onClick={() => setIsPlaying(!isPlaying)}
                            className="absolute top-4 right-4 bg-white/90 hover:bg-white rounded-full p-2 shadow-lg transition-all duration-300 hover:scale-110"
                            aria-label={isPlaying ? 'Pause' : 'Play'}
                          >
                            {isPlaying ? (
                              <Pause className="h-4 w-4 text-gray-700" />
                            ) : (
                              <Play className="h-4 w-4 text-gray-700" />
                            )}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-gray-700 hover:text-blue-500 rounded-full p-3 shadow-lg transition-all duration-300 hover:scale-110 z-10"
            aria-label="Previous slide"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-gray-700 hover:text-blue-500 rounded-full p-3 shadow-lg transition-all duration-300 hover:scale-110 z-10"
            aria-label="Next slide"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      </div>
    </section>
  )
}
