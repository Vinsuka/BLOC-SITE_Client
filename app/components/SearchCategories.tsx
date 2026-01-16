'use client'

import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

type SectionItem = {
  title: string
  description: string
  link?: string
}

type Section = {
  name: string
  items: SectionItem[]
}

const sections: Section[] = [
  {
    name: 'Marketing',
    items: [
      { title: 'Professional Photography & Videography', description: 'High-impact visuals that sell faster.' },
      { title: 'Advertising & Promotion', description: 'Targeted campaigns across top channels.' },
      { title: 'Branding a Property', description: 'Position your asset with a premium identity.' },
    ]
  },
  {
    name: 'Development',
    items: [
      { title: 'Land Development', description: 'From raw land to value-ready plots.' },
      { title: 'Housing Project Development', description: 'Plan, design, and deliver housing projects.' },
      { title: 'Build-to-Rent or Build-to-Sell Projects', description: 'Optimized strategies for BTR and BTS.' },
    ]
  },
  {
    name: 'Management',
    items: [
      { title: 'Rental Management', description: 'Tenant placement, rent collection, maintenance.' },
      { title: 'Building / Apartment Management', description: 'Day-to-day building operations handled end-to-end.' },
      { title: 'Airbnb / Short-Term Rental Management', description: 'Maximize occupancy and reviews.' },
    ]
  },
  {
    name: 'Evaluation & Legal',
    items: [
      { title: 'Property Valuation / Market Appraisal', description: 'Accurate valuations and market insights.' },
      { title: 'Document & Deed Verification', description: 'Ensure compliance and secure ownership.' },
      { title: 'BOQ & Construction Estimation', description: 'Cost breakdowns for smarter planning.' },
    ]
  },
  {
    name: 'Investment',
    items: [
      { title: 'Investor Portfolio Planning', description: 'Tailored growth strategies and risk balance.' },
      { title: 'ROI Analysis Reports', description: 'Data-backed returns and performance tracking.' },
      { title: 'Joint Venture (JV) Structuring', description: 'Deal structuring and partner alignment.' },
    ]
  },
]

export default function SearchCategories() {
  const [activeTab, setActiveTab] = useState<string>('Marketing')

  const tabs = sections.map(s => s.name)

  const activeSection = sections.find(s => s.name === activeTab) || sections[0]

  const exploreCtaFor = (name: string) => {
    if (name === 'Marketing') return 'View all Marketing Services'
    if (name === 'Development') return 'View all Development Services'
    if (name === 'Management') return 'View all Management Services'
    if (name === 'Evaluation & Legal') return 'View all Evaluation Services'
    if (name === 'Investment') return 'View all Investment Services'
    return 'Explore More'
  }

  const getServicePageUrl = (name: string) => {
    if (name === 'Marketing') return '/explore/services/property-marketing'
    if (name === 'Development') return '/explore/services/real-estate-development'
    if (name === 'Management') return '/explore/services/property-management'
    if (name === 'Evaluation & Legal') return '/explore/services/evaluation-legal'
    if (name === 'Investment') return '/explore/services/investment-advisory'
    return '/explore/services'
  }

  const getImagePath = (title: string): string => {
    const imageMap: { [key: string]: string } = {
      'Professional Photography & Videography': '/Professional Photography & Videography.png',
      'Advertising & Promotion': '/Advertising & Promotion.png',
      'Branding a Property': '/Branding a Property.png',
      'Land Development': '/Land Development.png',
      'Housing Project Development': '/Housing Project Development.png',
      'Build-to-Rent or Build-to-Sell Projects': '/Build-to-Rent.png',
      'Rental Management': '/Rental Management.png',
      'Building / Apartment Management': '/Building _ Apartment Management.png',
      'Airbnb / Short-Term Rental Management': '/Short-Term Rental Management.png',
      'Property Valuation / Market Appraisal': '/Property Valuation.png',
      'Document & Deed Verification': '/Document & Deed Verification.png',
      'BOQ & Construction Estimation': '/BOQ & Construction Estimation.png',
      'Investor Portfolio Planning': '/Investor Portfolio Planning.png',
      'ROI Analysis Reports': '/ROI Analysis Reports.png',
      'Joint Venture (JV) Structuring': '/Joint Venture (JV) Structuring.png',
    }
    return imageMap[title] || '/bg.png'
  }

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="text-left mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Everything Your Property Needs
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl">
            Professional support for every stage of property ownership, ensuring smooth, profitable results.
          </p>
        </div>

        <div className="mb-16">
          <div className="flex flex-wrap items-center justify-start gap-6">
            {tabs.map(tab => {
              const isActive = tab === activeTab
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-2 text-base md:text-lg transition-colors ${isActive ? 'font-semibold text-gray-900' : 'text-gray-600 hover:text-gray-900'}`}
                >
                  <div className="flex flex-col items-center">
                    <span>{tab}</span>
                    <span className={`mt-2 h-0.5 rounded-full transition-all duration-300 ${isActive ? 'w-10 bg-[#2ECC71]' : 'w-0 bg-transparent'}`}></span>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        <div className="mb-16">
          <h3 className="sr-only">{activeSection.name}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[...activeSection.items, { title: 'Explore More', description: exploreCtaFor(activeSection.name), link: '#' }].map((item) => (
              item.title === 'Explore More' ? (
                <div key={item.title} className="bg-white rounded-xl p-6 md:p-7 shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center">
                  <Link href={getServicePageUrl(activeSection.name)} className="text-[#2ECC71] hover:text-emerald-600 font-medium inline-flex items-center">
                    {item.description}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </div>
              ) : (
                <div key={item.title} className="bg-white rounded-xl p-6 md:p-7 shadow-md hover:shadow-lg transition-all duration-300">
                  <div className="flex items-start space-x-4">
                    <div className="shrink-0 w-28 h-28 md:w-32 md:h-32 rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center">
                      <img 
                        src={getImagePath(item.title)} 
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 text-left">
                      <h4 className="text-lg md:text-xl font-semibold text-gray-900 mb-1">{item.title}</h4>
                      <p className="text-gray-600 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                </div>
              )
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}


