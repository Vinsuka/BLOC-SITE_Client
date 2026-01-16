'use client'

import { Home, Shield, Users, ArrowRight, Star } from 'lucide-react'

const features = [
  {
    icon: Home,
    title: 'Wide Range of Properties',
    description: 'Thousands of listings updated daily',
    details: 'From luxury apartments to budget-friendly homes, we have properties for every need and budget.'
  },
  {
    icon: Shield,
    title: 'Verified Listings',
    description: 'Every property is manually verified by our team',
    details: 'Our expert team personally visits and verifies each property to ensure accuracy and authenticity.'
  },
  {
    icon: Users,
    title: 'Trusted by Locals',
    description: 'Join hundreds of property seekers across Sri Lanka',
    details: 'Over 10,000 satisfied customers have found their dream homes through our platform.'
  }
]

export default function WhyChooseBloc() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why choose BLOC
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We're committed to making your property search experience seamless and successful.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => {
            const IconComponent = feature.icon
            return (
              <div
                key={feature.title}
                className="text-center group cursor-pointer"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="bg-white rounded-2xl p-8 hover:shadow-lg transition-all duration-300 transform hover:scale-105 card-hover">
                  <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-200 transition-all duration-300">
                    <IconComponent className="h-8 w-8 text-blue-600 group-hover:text-blue-700 transition-colors duration-300" />
                  </div>
                  
                  <div className="text-2xl font-bold text-gray-900 mb-2">
                    0{index + 1}.
                  </div>
                  
                  <h3 className="text-lg font-bold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {feature.details}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Client Stories Section */}
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-3xl p-6 md:p-10 text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24"></div>
          
          <div className="relative z-10 max-w-4xl mx-auto text-center">
            <div className="mb-4">
              <Star className="h-10 w-10 mx-auto mb-3 text-white/90" fill="white" />
            </div>
            
            <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4">
              Client Stories
            </h3>
            
            <p className="text-base md:text-lg text-white/90 mb-6 max-w-2xl mx-auto">
              Discover how we've helped thousands of clients find their dream properties and achieve their real estate goals across Sri Lanka.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="text-2xl md:text-3xl font-bold mb-1">500+</div>
                <div className="text-sm md:text-base text-white/90">Success Stories</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="text-2xl md:text-3xl font-bold mb-1">4.9/5</div>
                <div className="text-sm md:text-base text-white/90">Average Rating</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="text-2xl md:text-3xl font-bold mb-1">99%</div>
                <div className="text-sm md:text-base text-white/90">Client Satisfaction</div>
              </div>
            </div>

            <a
              href="/client-stories"
              className="inline-flex items-center gap-2 bg-white text-blue-600 hover:bg-gray-50 font-semibold px-6 py-3 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 text-sm md:text-base"
            >
              View All Client Stories
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}


