'use client'

import Navbar from '../../../components/Navbar'
import Footer from '../../../components/Footer'
import { Shield, ArrowLeft, CheckCircle, Building2, MapPin, Hammer, Lightbulb } from 'lucide-react'
import Link from 'next/link'

export default function RealEstateDevelopmentServicesPage() {
  const features = [
    {
      icon: Building2,
      title: 'Project Planning',
      description: 'Strategic planning and feasibility studies to ensure successful development projects from concept to completion.',
    },
    {
      icon: MapPin,
      title: 'Site Selection',
      description: 'Expert analysis and selection of prime locations based on market trends, demographics, and growth potential.',
    },
    {
      icon: Hammer,
      title: 'Construction Management',
      description: 'End-to-end construction oversight ensuring quality, timelines, and budget adherence.',
    },
    {
      icon: Lightbulb,
      title: 'Design & Architecture',
      description: 'Innovative design solutions that maximize value, functionality, and aesthetic appeal.',
    },
  ]

  const services = [
    'Land acquisition and development',
    'Feasibility studies and market analysis',
    'Architectural design and planning',
    'Construction project management',
    'Permit and regulatory approvals',
    'Infrastructure development',
    'Sustainable building practices',
    'Project financing assistance',
  ]

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Button */}
          <Link 
            href="/explore/services" 
            className="inline-flex items-center text-primary-500 hover:text-primary-600 mb-6 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Services
          </Link>

          {/* Header */}
          <div className="mb-12">
            <div className="flex items-center mb-4">
              <Shield className="h-12 w-12 text-primary-500 mr-4" />
              <h1 className="text-4xl font-bold text-gray-900">Real Estate Development Services</h1>
            </div>
            <p className="text-lg text-gray-600 max-w-3xl">
              Transform your vision into reality with our comprehensive real estate development services. From initial 
              planning to final construction, we provide end-to-end solutions for residential, commercial, and mixed-use developments.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow">
                <feature.icon className="h-10 w-10 text-primary-500 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>

          {/* Services List */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Our Development Services Include</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {services.map((service, index) => (
                <div key={index} className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-primary-500 mr-3 mt-0.5 flex-shrink-0" />
                  <p className="text-gray-700">{service}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <div className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg shadow-lg p-8 text-center text-white">
            <h2 className="text-2xl font-bold mb-4">Ready to Start Your Development Project?</h2>
            <p className="text-lg mb-6 opacity-90">
              Partner with us to bring your real estate development vision to life with expert guidance and execution.
            </p>
            <button className="bg-white text-primary-500 font-semibold px-8 py-3 rounded-full hover:bg-gray-100 transition-colors">
              Discuss Your Project
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}






