'use client'

export default function CTASection() {
  return (
    <section className="bg-primary-500 py-16">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="text-white mb-6 md:mb-0">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">
              Looking to advertise a property? We can help.
            </h2>
          </div>
          <button className="bg-white text-primary-500 hover:bg-gray-100 font-semibold px-8 py-4 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg">
            List your property with us
          </button>
        </div>
      </div>
    </section>
  )
}




