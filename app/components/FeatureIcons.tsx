'use client'

import { Home, Map, Building2, Briefcase, Building, BedDouble } from 'lucide-react'

const features = [
  {
    icon: Home,
    title: 'House'
  },
  {
    icon: Map,
    title: 'Land'
  },
  {
    icon: Building2,
    title: 'Apartments'
  },
  {
    icon: Briefcase,
    title: 'Commercial'
  },
  {
    icon: BedDouble,
    title: 'Hotel & Villa'
  }
]

export default function FeatureIcons() {
  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Handpicked Properties from the Experts
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Our team of real estate experts carefully curates the best properties to help you find your perfect home.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 w-fit mx-auto justify-items-center">
          {features.map((feature, index) => {
            const IconComponent = feature.icon
            return (
              <div
                key={feature.title}
                className="text-center group cursor-pointer"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 border border-[#2ECC71]/20 hover:border-[#2ECC71]/40">
                  <div className="w-36 h-36 sm:w-40 sm:h-40 flex flex-col items-center justify-center p-6">
                    <div className="bg-[#2ECC71]/10 rounded-xl w-14 h-14 flex items-center justify-center mb-3 group-hover:bg-[#2ECC71]/20 transition-colors duration-300">
                      <IconComponent className="h-7 w-7 text-[#2ECC71]" />
                    </div>
                    <h3 className="text-base font-semibold text-gray-900">{feature.title}</h3>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}


