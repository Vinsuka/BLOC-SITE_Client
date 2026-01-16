'use client'

import Navbar from '../../../components/Navbar'
import Footer from '../../../components/Footer'
import { Briefcase, ArrowLeft, CheckCircle, TrendingUp, PieChart, Target, BarChart } from 'lucide-react'
import Link from 'next/link'

export default function InvestmentAdvisoryServicesPage() {
  const features = [
    {
      icon: TrendingUp,
      title: 'Market Analysis',
      description: 'In-depth market research and trend analysis to identify profitable investment opportunities.',
    },
    {
      icon: PieChart,
      title: 'Portfolio Strategy',
      description: 'Customized investment strategies tailored to your financial goals and risk tolerance.',
    },
    {
      icon: Target,
      title: 'Risk Assessment',
      description: 'Comprehensive risk evaluation to protect your investments and maximize returns.',
    },
    {
      icon: BarChart,
      title: 'Performance Tracking',
      description: 'Regular monitoring and reporting on your investment portfolio performance.',
    },
  ]

  const services = [
    'Investment opportunity analysis',
    'Portfolio diversification strategies',
    'Risk assessment and mitigation',
    'ROI projections and financial modeling',
    'Market trend forecasting',
    'Property investment recommendations',
    'Exit strategy planning',
    'Tax optimization advice',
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
              <Briefcase className="h-12 w-12 text-primary-500 mr-4" />
              <h1 className="text-4xl font-bold text-gray-900">Investment & Advisory Services</h1>
            </div>
            <p className="text-lg text-gray-600 max-w-3xl">
              Make informed real estate investment decisions with our expert advisory services. Our team provides 
              strategic guidance, market insights, and personalized recommendations to help you build and optimize your property investment portfolio.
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
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Our Investment & Advisory Services Include</h2>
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
            <h2 className="text-2xl font-bold mb-4">Ready to Grow Your Real Estate Portfolio?</h2>
            <p className="text-lg mb-6 opacity-90">
              Get expert investment advice and strategic guidance to maximize your returns in the real estate market.
            </p>
            <button className="bg-white text-primary-500 font-semibold px-8 py-3 rounded-full hover:bg-gray-100 transition-colors">
              Book Consultation
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}






