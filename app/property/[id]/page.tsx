'use client'

import { useParams, useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import { 
  ArrowLeft, Heart, Share2, Phone, Mail, MessageCircle, 
  MapPin, Bed, Bath, Square, Calendar, Building2, Car,
  CheckCircle, Star, Camera, ChevronLeft, ChevronRight
} from 'lucide-react'
import Link from 'next/link'
import propertiesData from '../../data/properties.json'

interface Property {
  id: number
  name: string
  location: string
  city: string
  price: string
  monthlyRent?: string
  image: string
  type?: string
  deliveryDate?: string
  beds?: number
  baths?: number
  sqft?: number
  propertyType?: string
  furnished?: boolean
  leaseTerm?: string
  commercialType?: string
  parking?: number
  floors?: number
  size?: number
}

export default function PropertyDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [property, setProperty] = useState<Property | null>(null)
  const [isFavorite, setIsFavorite] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [loading, setLoading] = useState(true)

  // Generate additional images for gallery
  const propertyImages = property ? [
    property.image,
    property.image.replace('?w=400&h=300&fit=crop', '?w=800&h=600&fit=crop'),
    property.image.replace('?w=400&h=300&fit=crop', '?w=800&h=600&fit=crop&auto=format'),
  ] : []

  useEffect(() => {
    const propertyId = parseInt(params.id as string)
    
    // Try to find property in buy properties
    let foundProperty = propertiesData.properties.find(p => p.id === propertyId)
    
    // If not found, it might be a rental or commercial property
    // For now, we'll use the buy properties data structure
    if (!foundProperty) {
      // Generate rental property data
      foundProperty = propertiesData.properties.find(p => p.id === propertyId % 15 || p.id === 1)
    }

    if (foundProperty) {
      const prop: Property = {
        ...foundProperty,
        monthlyRent: foundProperty.type === 'featured' ? calculateMonthlyRent(foundProperty.price) : undefined,
        furnished: Math.random() > 0.5,
        leaseTerm: ['1 Year', '2 Years', '3+ Years'][Math.floor(Math.random() * 3)],
      }
      setProperty(prop)
    }
    
    setLoading(false)
  }, [params.id])

  function calculateMonthlyRent(buyPrice: string): string {
    const price = parseInt(buyPrice.replace(/[^\d]/g, ''))
    const monthly = Math.floor(price * 0.005 / 1000) * 1000
    if (monthly >= 1000000) {
      return `LKR ${(monthly / 1000000).toFixed(1)}M`
    }
    return `LKR ${(monthly / 1000).toFixed(0)}K`
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="pt-24 pb-16 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading property details...</p>
          </div>
        </div>
        <Footer />
      </main>
    )
  }

  if (!property) {
    return (
      <main className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="pt-24 pb-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center py-16">
              <h1 className="text-2xl font-bold text-gray-900 mb-4">Property Not Found</h1>
              <p className="text-gray-600 mb-6">The property you're looking for doesn't exist.</p>
              <Link 
                href="/buy"
                className="inline-flex items-center text-primary-500 hover:text-primary-600 font-medium"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Properties
              </Link>
            </div>
          </div>
        </div>
        <Footer />
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="pt-24">
        {/* Back Button */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <button
            onClick={() => router.back()}
            className="inline-flex items-center text-primary-500 hover:text-primary-600 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </button>
        </div>

        {/* Image Gallery */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          <div className="relative bg-white rounded-lg overflow-hidden shadow-lg">
            <div className="relative h-[500px] md:h-[600px]">
              <img
                src={propertyImages[currentImageIndex]}
                alt={property.name}
                className="w-full h-full object-cover"
              />
              
              {/* Image Navigation */}
              {propertyImages.length > 1 && (
                <>
                  <button
                    onClick={() => setCurrentImageIndex((prev) => (prev - 1 + propertyImages.length) % propertyImages.length)}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-2 shadow-lg transition-colors"
                  >
                    <ChevronLeft className="h-6 w-6 text-gray-700" />
                  </button>
                  <button
                    onClick={() => setCurrentImageIndex((prev) => (prev + 1) % propertyImages.length)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-2 shadow-lg transition-colors"
                  >
                    <ChevronRight className="h-6 w-6 text-gray-700" />
                  </button>
                </>
              )}

              {/* Image Indicators */}
              {propertyImages.length > 1 && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  {propertyImages.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`h-2 rounded-full transition-all ${
                        index === currentImageIndex ? 'w-8 bg-white' : 'w-2 bg-white/50'
                      }`}
                    />
                  ))}
                </div>
              )}

              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {property.type === 'new-project' && (
                  <span className="bg-primary-500 text-white px-4 py-2 rounded-full text-sm font-medium">
                    Off-plan
                  </span>
                )}
                {property.furnished && (
                  <span className="bg-primary-500 text-white px-4 py-2 rounded-full text-sm font-medium">
                    Furnished
                  </span>
                )}
                {property.commercialType && (
                  <span className="bg-primary-500 text-white px-4 py-2 rounded-full text-sm font-medium">
                    {property.commercialType}
                  </span>
                )}
              </div>

              {/* Action Buttons */}
              <div className="absolute top-4 right-4 flex gap-2">
                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  className="bg-white rounded-full p-3 hover:bg-gray-100 transition-colors shadow-lg"
                >
                  <Heart className={`h-5 w-5 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
                </button>
                <button className="bg-white rounded-full p-3 hover:bg-gray-100 transition-colors shadow-lg">
                  <Share2 className="h-5 w-5 text-gray-600" />
                </button>
              </div>
            </div>

            {/* Thumbnail Gallery */}
            {propertyImages.length > 1 && (
              <div className="grid grid-cols-4 gap-2 p-4 bg-gray-50">
                {propertyImages.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`relative h-20 rounded-lg overflow-hidden border-2 transition-all ${
                      index === currentImageIndex ? 'border-primary-500' : 'border-transparent'
                    }`}
                  >
                    <img src={img} alt={`${property.name} ${index + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Main Info */}
            <div className="lg:col-span-2">
              {/* Title and Location */}
              <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{property.name}</h1>
                <div className="flex items-center text-gray-600 mb-4">
                  <MapPin className="h-5 w-5 mr-2" />
                  <span>{property.location}, {property.city}</span>
                </div>

                {/* Price */}
                <div className="border-t pt-4">
                  {property.monthlyRent ? (
                    <div>
                      <p className="text-3xl font-bold text-gray-900 mb-1">{property.monthlyRent}</p>
                      <p className="text-sm text-gray-500">per month</p>
                      {property.leaseTerm && (
                        <p className="text-sm text-primary-600 mt-2 font-medium">{property.leaseTerm} lease term</p>
                      )}
                    </div>
                  ) : (
                    <div>
                      <p className="text-3xl font-bold text-gray-900 mb-1">{property.price}</p>
                      {property.type === 'new-project' && (
                        <p className="text-sm text-gray-500 mt-1">Payment Plan Available</p>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Property Details */}
              <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Property Details</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {property.beds && (
                    <div className="flex items-center gap-2">
                      <Bed className="h-5 w-5 text-primary-500" />
                      <div>
                        <p className="text-sm text-gray-600">Bedrooms</p>
                        <p className="font-semibold text-gray-900">{property.beds}</p>
                      </div>
                    </div>
                  )}
                  {property.baths && (
                    <div className="flex items-center gap-2">
                      <Bath className="h-5 w-5 text-primary-500" />
                      <div>
                        <p className="text-sm text-gray-600">Bathrooms</p>
                        <p className="font-semibold text-gray-900">{property.baths}</p>
                      </div>
                    </div>
                  )}
                  {property.sqft && (
                    <div className="flex items-center gap-2">
                      <Square className="h-5 w-5 text-primary-500" />
                      <div>
                        <p className="text-sm text-gray-600">Area</p>
                        <p className="font-semibold text-gray-900">{property.sqft.toLocaleString()} sqft</p>
                      </div>
                    </div>
                  )}
                  {property.propertyType && (
                    <div className="flex items-center gap-2">
                      <Building2 className="h-5 w-5 text-primary-500" />
                      <div>
                        <p className="text-sm text-gray-600">Type</p>
                        <p className="font-semibold text-gray-900">{property.propertyType}</p>
                      </div>
                    </div>
                  )}
                  {property.floors && (
                    <div className="flex items-center gap-2">
                      <Building2 className="h-5 w-5 text-primary-500" />
                      <div>
                        <p className="text-sm text-gray-600">Floors</p>
                        <p className="font-semibold text-gray-900">{property.floors}</p>
                      </div>
                    </div>
                  )}
                  {property.parking && (
                    <div className="flex items-center gap-2">
                      <Car className="h-5 w-5 text-primary-500" />
                      <div>
                        <p className="text-sm text-gray-600">Parking</p>
                        <p className="font-semibold text-gray-900">{property.parking} spaces</p>
                      </div>
                    </div>
                  )}
                  {property.deliveryDate && (
                    <div className="flex items-center gap-2">
                      <Calendar className="h-5 w-5 text-primary-500" />
                      <div>
                        <p className="text-sm text-gray-600">Delivery</p>
                        <p className="font-semibold text-gray-900">{property.deliveryDate}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Description */}
              <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Description</h2>
                <p className="text-gray-700 leading-relaxed">
                  {property.name} is a stunning {property.propertyType?.toLowerCase() || 'property'} located in the heart of {property.location}, {property.city}. 
                  This exceptional property offers {property.beds ? `${property.beds} bedrooms` : 'spacious rooms'} and {property.baths ? `${property.baths} bathrooms` : 'modern amenities'}, 
                  spanning {property.sqft ? `${property.sqft.toLocaleString()} square feet` : 'generous living space'}.
                  {property.type === 'new-project' && ` This off-plan development is scheduled for delivery in ${property.deliveryDate}.`}
                  {property.furnished && ' The property comes fully furnished with modern amenities and stylish decor.'}
                  {property.commercialType && ` Perfect for ${property.commercialType.toLowerCase()} use, this commercial space offers excellent potential for your business needs.`}
                </p>
              </div>

              {/* Features */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Features & Amenities</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {[
                    'Modern Architecture',
                    'High-Speed Internet Ready',
                    'Security System',
                    'Air Conditioning',
                    'Balcony/Terrace',
                    'Swimming Pool',
                    'Gym Facilities',
                    'Parking Available',
                    property.furnished && 'Fully Furnished',
                    property.commercialType && 'Prime Location',
                  ].filter(Boolean).map((feature, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-primary-500 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Contact & Actions */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Contact Agent</h3>
                
                <div className="space-y-3 mb-6">
                  <button className="w-full bg-primary-500 hover:bg-primary-600 text-white font-medium px-4 py-3 rounded-lg transition-colors flex items-center justify-center gap-2">
                    <Phone className="h-5 w-5" />
                    Call Now
                  </button>
                  <button className="w-full border border-primary-500 text-primary-500 hover:bg-primary-50 font-medium px-4 py-3 rounded-lg transition-colors flex items-center justify-center gap-2">
                    <MessageCircle className="h-5 w-5" />
                    WhatsApp
                  </button>
                  <button className="w-full border border-gray-300 text-gray-700 hover:bg-gray-50 font-medium px-4 py-3 rounded-lg transition-colors flex items-center justify-center gap-2">
                    <Mail className="h-5 w-5" />
                    Email
                  </button>
                </div>

                <div className="border-t pt-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                      <span className="text-primary-600 font-bold text-lg">BL</span>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">BLOC Estate Agent</p>
                      <p className="text-sm text-gray-600">Verified Agent</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 mb-4">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                    <span className="text-sm text-gray-600 ml-2">4.9 (127 reviews)</span>
                  </div>
                  <p className="text-sm text-gray-600">
                    Professional real estate agent ready to assist you with this property.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}






