'use client'

import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import { Briefcase, Home, FileText, Shield, HeadphonesIcon, ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function ServicesPage() {
  const services = [
    {
      icon: Home,
      title: 'Property Marketing Services',
      description: 'Maximize your property\'s visibility and attract the right buyers or tenants with comprehensive marketing solutions.',
      href: '/explore/services/property-marketing',
    },
    {
      icon: FileText,
      title: 'Evaluation & Legal Services',
      description: 'Protect your investment with comprehensive evaluation and legal services for secure property transactions.',
      href: '/explore/services/evaluation-legal',
    },
    {
      icon: Shield,
      title: 'Real Estate Development Services',
      description: 'Transform your vision into reality with end-to-end development solutions from planning to construction.',
      href: '/explore/services/real-estate-development',
    },
    {
      icon: Briefcase,
      title: 'Investment & Advisory Services',
      description: 'Get expert investment advice and strategic guidance to maximize your returns in the real estate market.',
      href: '/explore/services/investment-advisory',
    },
    {
      icon: HeadphonesIcon,
      title: 'Property Management Services',
      description: 'Comprehensive property management solutions to maximize returns while minimizing your workload.',
      href: '/explore/services/property-management',
    },
  ]

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h1>
          <p className="text-lg text-gray-600 mb-12">
            Comprehensive real estate services to help you with all your property needs.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Link 
                key={index} 
                href={service.href}
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-all duration-300 group cursor-pointer"
              >
                <service.icon className="h-12 w-12 text-primary-500 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-primary-500 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <div className="flex items-center text-primary-500 font-medium group-hover:translate-x-2 transition-transform">
                  Learn more <ArrowRight className="h-4 w-4 ml-2" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}


