'use client'

import Navbar from '../../../components/Navbar'
import Footer from '../../../components/Footer'
import { HeadphonesIcon, ArrowLeft, CheckCircle, Wrench, DollarSign, Shield, Clock } from 'lucide-react'
import Link from 'next/link'

export default function PropertyManagementServicesPage() {
  const features = [
    {
      icon: Wrench,
      title: 'Maintenance & Repairs',
      description: '24/7 maintenance support and quick response to repair requests to keep your property in top condition.',
    },
    {
      icon: DollarSign,
      title: 'Rent Collection',
      description: 'Automated rent collection systems and financial reporting for seamless property management.',
    },
    {
      icon: Shield,
      title: 'Tenant Screening',
      description: 'Comprehensive background checks and credit verification to find reliable tenants.',
    },
    {
      icon: Clock,
      title: 'Property Inspections',
      description: 'Regular property inspections to ensure compliance and identify maintenance needs early.',
    },
  ]

  const services = [
    'Tenant acquisition and screening',
    'Lease preparation and management',
    'Rent collection and accounting',
    'Property maintenance coordination',
    'Emergency response services',
    'Financial reporting and statements',
    'Legal compliance management',
    'Vendor management',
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
              <HeadphonesIcon className="h-12 w-12 text-primary-500 mr-4" />
              <h1 className="text-4xl font-bold text-gray-900">Property Management Services</h1>
            </div>
            <p className="text-lg text-gray-600 max-w-3xl">
              Comprehensive property management solutions designed to maximize your investment returns while minimizing your workload. 
              From tenant relations to maintenance coordination, we handle all aspects of property management with professionalism and expertise.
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
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Our Management Services Include</h2>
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
            <h2 className="text-2xl font-bold mb-4">Simplify Your Property Management</h2>
            <p className="text-lg mb-6 opacity-90">
              Let our expert team handle all aspects of your property while you enjoy passive income.
            </p>
            <button className="bg-white text-primary-500 font-semibold px-8 py-3 rounded-full hover:bg-gray-100 transition-colors">
              Contact Us Today
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}






