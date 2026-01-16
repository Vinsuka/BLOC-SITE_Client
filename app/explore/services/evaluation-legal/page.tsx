'use client'

import Navbar from '../../../components/Navbar'
import Footer from '../../../components/Footer'
import { FileText, ArrowLeft, CheckCircle, Scale, Search, FileCheck, Gavel } from 'lucide-react'
import Link from 'next/link'

export default function EvaluationLegalServicesPage() {
  const features = [
    {
      icon: Scale,
      title: 'Property Valuation',
      description: 'Accurate property assessments using market data, comparable sales, and professional expertise.',
    },
    {
      icon: Search,
      title: 'Due Diligence',
      description: 'Comprehensive property investigations including title searches, encumbrances, and legal compliance checks.',
    },
    {
      icon: FileCheck,
      title: 'Documentation',
      description: 'Expert preparation and review of all legal documents including contracts, deeds, and agreements.',
    },
    {
      icon: Gavel,
      title: 'Legal Advisory',
      description: 'Professional legal guidance for property transactions, disputes, and regulatory compliance.',
    },
  ]

  const services = [
    'Property valuation and appraisal',
    'Title verification and searches',
    'Legal document preparation',
    'Contract review and negotiation',
    'Due diligence investigations',
    'Regulatory compliance checks',
    'Property dispute resolution',
    'Real estate transaction support',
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
              <FileText className="h-12 w-12 text-primary-500 mr-4" />
              <h1 className="text-4xl font-bold text-gray-900">Evaluation & Legal Services</h1>
            </div>
            <p className="text-lg text-gray-600 max-w-3xl">
              Protect your investment with our comprehensive evaluation and legal services. Our team of certified appraisers 
              and legal experts ensures your property transactions are secure, compliant, and properly documented.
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
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Our Evaluation & Legal Services Include</h2>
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
            <h2 className="text-2xl font-bold mb-4">Need Professional Evaluation or Legal Support?</h2>
            <p className="text-lg mb-6 opacity-90">
              Our expert team is ready to assist you with all your property evaluation and legal needs.
            </p>
            <button className="bg-white text-primary-500 font-semibold px-8 py-3 rounded-full hover:bg-gray-100 transition-colors">
              Schedule Consultation
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}






