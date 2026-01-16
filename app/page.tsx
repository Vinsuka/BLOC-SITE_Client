'use client'

import { useState } from 'react'
import Navbar from './components/Navbar'
import HeroSearch from './components/HeroSearch'
import FeatureIcons from './components/FeatureIcons'
import ProjectsSection from './components/ProjectsSection'
import SearchCategories from './components/SearchCategories'
import TopPicksCarousel from './components/TopPicksCarousel'
import Localities from './components/Localities'
import WhyChooseBloc from './components/WhyChooseBloc'
import CTASection from './components/CTASection'
import Footer from './components/Footer'
import propertiesData from './data/properties.json'

export default function Home() {
  const [filteredProperties, setFilteredProperties] = useState(propertiesData.properties)

  const handleSearch = (city: string) => {
    if (city) {
      const filtered = propertiesData.properties.filter(
        property => property.city.toLowerCase().includes(city.toLowerCase())
      )
      setFilteredProperties(filtered)
    } else {
      setFilteredProperties(propertiesData.properties)
    }
  }

  return (
    <main className="min-h-screen">
      <Navbar />
      
      <HeroSearch onSearch={handleSearch} />
      
      <FeatureIcons />
      
      <ProjectsSection />
      
      <SearchCategories />
      
      <TopPicksCarousel />
      
      <Localities />
      
      <WhyChooseBloc />
      
      <CTASection />
      
      <Footer />
    </main>
  )
}


