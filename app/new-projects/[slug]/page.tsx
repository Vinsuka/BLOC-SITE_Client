'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import { 
  ArrowLeft, 
  Download, 
  Building2, 
  MapPin, 
  Calendar, 
  CreditCard,
  Home,
  Map,
  ChevronRight,
  MessageCircle,
  Check,
  FileText,
  Clock
} from 'lucide-react'
import Link from 'next/link'
import propertiesData from '../../data/properties.json'

interface ProjectUnit {
  id: string
  type: string
  beds: string
  price: string
  size: string
  sizeRange?: string
  bathrooms: number
  floorPlan?: string
}

interface NewProject {
  id: number
  name: string
  location: string
  city: string
  deliveryDate: string
  price: string
  launchPrice?: string
  image: string
  propertyType?: string
  beds?: string
  baths?: number
  sqft?: number
  developer?: string
  paymentPlan?: string
  constructionProgress?: number
  hasDeveloperStock?: boolean
}

export default function ProjectDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [project, setProject] = useState<NewProject | null>(null)
  const [units, setUnits] = useState<ProjectUnit[]>([])
  const [selectedPaymentPlan, setSelectedPaymentPlan] = useState(0)

  useEffect(() => {
    // Generate project data (in real app, fetch from API)
    const projects = generateProjects()
    const slug = params.slug as string
    const foundProject = projects.find(p => generateSlug(p.name) === slug)
    
    if (foundProject) {
      setProject(foundProject)
      setUnits(generateUnitsForProject(foundProject))
    }
  }, [params.slug])

  function generateSlug(name: string): string {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
  }

  function generateProjects(): NewProject[] {
    const developers = [
      'Emaar Properties',
      'Damac Properties',
      'Sobha Realty',
      'Nshama',
      'Danube Properties',
      'Meraas Holding',
      'Azizi Developments',
      'BLOC Developers',
    ]

    return propertiesData.properties
      .filter(p => p.type === 'new-project' || !p.type)
      .map((prop, index) => ({
        ...prop,
        developer: developers[index % developers.length],
        launchPrice: prop.price,
        paymentPlan: generatePaymentPlan(),
        constructionProgress: Math.floor(Math.random() * 30) + 1,
        beds: prop.beds ? `${prop.beds}` : undefined,
        hasDeveloperStock: Math.random() > 0.5,
      }))
      .concat([
        {
          id: 101,
          name: 'Grand Marina Residences',
          location: 'Colombo 02',
          city: 'Colombo',
          deliveryDate: 'Q2 2028',
          price: 'LKR 28M',
          launchPrice: 'LKR 28M',
          image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&h=300&fit=crop',
          propertyType: 'Apartment',
          beds: '2 - 4',
          baths: 3,
          sqft: 1500,
          developer: 'Emaar Properties',
          paymentPlan: '10/70/20',
          constructionProgress: 15,
          hasDeveloperStock: true,
        },
        {
          id: 102,
          name: 'Ocean Park Villas',
          location: 'Galle',
          city: 'Galle',
          deliveryDate: 'Q3 2028',
          price: 'LKR 32M',
          launchPrice: 'LKR 32M',
          image: 'https://images.unsplash.com/photo-1600566753190-17f63ba28474?w=400&h=300&fit=crop',
          propertyType: 'Villa',
          beds: '4 - 5',
          baths: 4,
          sqft: 3200,
          developer: 'Damac Properties',
          paymentPlan: '20/50/30',
          constructionProgress: 8,
          hasDeveloperStock: true,
        },
      ])
  }

  function generatePaymentPlan(): string {
    const plans = ['10/70/20', '20/50/30', '20/40/40', '50/50', '80/20']
    return plans[Math.floor(Math.random() * plans.length)]
  }

  function generateUnitsForProject(project: NewProject): ProjectUnit[] {
    const bedsRange = project.beds?.includes('-') 
      ? project.beds.split('-').map(s => parseInt(s.trim()))
      : project.beds ? [parseInt(project.beds)] : [2, 3, 4]
    
    return bedsRange.map((beds, index) => ({
      id: `unit-${beds}-${index}`,
      type: project.propertyType || 'Apartment',
      beds: `${beds} Bed${beds !== 1 ? 's' : ''}`,
      price: index === 0 ? project.launchPrice || project.price : `LKR ${(parseInt(project.price.replace(/[^\d]/g, '')) / 1000000 + (index * 2)).toFixed(1)}M`,
      size: project.sqft ? `${project.sqft + (index * 200)} sqft` : 'N/A',
      sizeRange: index > 0 ? `${project.sqft ? project.sqft + (index * 200) : 1200} - ${project.sqft ? project.sqft + (index * 400) : 1800} sqft` : undefined,
      bathrooms: (project.baths || 2) + index,
    }))
  }

  if (!project) {
    return (
      <main className="min-h-screen">
        <Navbar />
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <p className="text-gray-600 text-lg mb-4">Project not found</p>
            <Link href="/new-projects" className="text-primary-500 hover:text-primary-600">
              Back to New Projects
            </Link>
          </div>
        </div>
      </main>
    )
  }

  const paymentPlans = [
    {
      name: 'Option 1',
      downPayment: '10%',
      downPaymentLabel: 'At sales launch',
      construction: '70%',
      constructionLabel: 'During construction',
      handover: '20%',
      handoverLabel: 'On handover',
    },
    {
      name: 'Option 2',
      downPayment: '10%',
      downPaymentLabel: 'At sales launch',
      construction: '70%',
      constructionLabel: 'During construction (7 Installments)',
      handover: '20%',
      handoverLabel: 'On handover',
    },
  ]

  const amenities = [
    'Indoor Swimming Pool',
    'Landscaped Gardens',
    'CCTV Security',
    'Gymnasium',
    'Restaurants',
    "Children's Play Area",
    'Parking',
    '24/7 Security',
  ]

  const similarProjects = generateProjects().slice(0, 6).filter(p => p.id !== project.id)

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b pt-20 pb-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm">
            <Link href="/new-projects" className="text-gray-600 hover:text-primary-500">
              New projects
            </Link>
            <ChevronRight className="h-4 w-4 text-gray-400" />
            <span className="text-gray-600">{project.city}</span>
            <ChevronRight className="h-4 w-4 text-gray-400" />
            <span className="text-gray-600">{project.location}</span>
            <ChevronRight className="h-4 w-4 text-gray-400" />
            <span className="text-gray-900 font-medium">{project.name}</span>
          </div>
        </div>
      </div>

      {/* Hero Image Section */}
      <div className="relative h-[400px] md:h-[500px]">
        <img
          src={project.image}
          alt={project.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute top-4 left-4">
          <span className="bg-primary-500 text-white px-3 py-1.5 rounded-full text-sm font-medium">
            Off-plan
          </span>
        </div>
        <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
          <div className="text-white">
            {project.deliveryDate && (
              <p className="text-sm mb-2">Delivery Date: {project.deliveryDate}</p>
            )}
          </div>
          <button className="bg-white text-gray-900 px-4 py-2 rounded-lg hover:bg-gray-100 flex items-center gap-2 text-sm font-medium">
            <Download className="h-4 w-4" />
            Download project brochure
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2">
            {/* Project Title */}
            <div className="mb-6">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                {project.name}
              </h1>
              <p className="text-2xl font-bold text-primary-500 mb-2">
                Launch price {project.launchPrice || project.price}*
              </p>
              <p className="text-sm text-gray-600">
                *Prices, availability, and purchase conditions may change frequently. Contact a representative for the latest availability and pricing.
              </p>
            </div>

            {/* Developer Info */}
            {project.developer && (
              <div className="bg-gray-50 rounded-lg p-4 mb-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Building2 className="h-8 w-8 text-primary-500" />
                  <div>
                    <p className="text-sm text-gray-600">Developer</p>
                    <p className="font-semibold text-gray-900">{project.developer}</p>
                  </div>
                </div>
                <button className="text-primary-500 hover:text-primary-600 text-sm font-medium">
                  View developer details
                </button>
              </div>
            )}

            {/* Key Information */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Key information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <Calendar className="h-5 w-5 text-primary-500 mt-0.5" />
                  <div>
                    <p className="text-sm text-gray-600">Delivery date</p>
                    <p className="font-medium text-gray-900">{project.deliveryDate}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-primary-500 mt-0.5" />
                  <div>
                    <p className="text-sm text-gray-600">Location</p>
                    <p className="font-medium text-gray-900">{project.city}, {project.location}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CreditCard className="h-5 w-5 text-primary-500 mt-0.5" />
                  <div>
                    <p className="text-sm text-gray-600">Payment plan</p>
                    <p className="font-medium text-gray-900">See {paymentPlans.length} payment plans available</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Home className="h-5 w-5 text-primary-500 mt-0.5" />
                  <div>
                    <p className="text-sm text-gray-600">Property types</p>
                    <p className="font-medium text-gray-900 capitalize">{project.propertyType || 'Apartment'}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Building2 className="h-5 w-5 text-primary-500 mt-0.5" />
                  <div>
                    <p className="text-sm text-gray-600">Number of buildings</p>
                    <p className="font-medium text-gray-900">1</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <FileText className="h-5 w-5 text-primary-500 mt-0.5" />
                  <div>
                    <p className="text-sm text-gray-600">Ownership type</p>
                    <p className="font-medium text-gray-900">Freehold</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Similar Projects */}
            <div className="mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Similar projects like this</h2>
              <div className="space-y-3">
                {similarProjects.slice(0, 6).map((similar) => (
                  <Link
                    key={similar.id}
                    href={`/new-projects/${generateSlug(similar.name)}`}
                    className="block p-4 border border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-colors"
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-semibold text-gray-900">{similar.name}</p>
                        <p className="text-sm text-gray-600">{similar.city}, {similar.location}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-gray-900">From: {similar.launchPrice || similar.price}</p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
              <Link
                href="/new-projects"
                className="mt-4 inline-block text-primary-500 hover:text-primary-600 font-medium text-sm"
              >
                See more similar projects
              </Link>
            </div>

            {/* Payment Plans */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Payment plan</h2>
              <div className="flex gap-2 mb-4 border-b">
                {paymentPlans.map((plan, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedPaymentPlan(index)}
                    className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ${
                      selectedPaymentPlan === index
                        ? 'border-primary-500 text-primary-500'
                        : 'border-transparent text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    {plan.name}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <p className="text-2xl font-bold text-gray-900 mb-1">{paymentPlans[selectedPaymentPlan].downPayment}</p>
                  <p className="text-sm text-gray-600">{paymentPlans[selectedPaymentPlan].downPaymentLabel}</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900 mb-1">{paymentPlans[selectedPaymentPlan].construction}</p>
                  <p className="text-sm text-gray-600">{paymentPlans[selectedPaymentPlan].constructionLabel}</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900 mb-1">{paymentPlans[selectedPaymentPlan].handover}</p>
                  <p className="text-sm text-gray-600">{paymentPlans[selectedPaymentPlan].handoverLabel}</p>
                </div>
              </div>
            </div>

            {/* Project Timeline */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Project timeline</h2>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-primary-500" />
                  <div>
                    <p className="text-sm text-gray-600">Project announcement</p>
                    <p className="font-medium text-gray-900">-</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-primary-500" />
                  <div>
                    <p className="text-sm text-gray-600">Construction Started</p>
                    <p className="font-medium text-gray-900">September 2024</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-primary-500" />
                  <div>
                    <p className="text-sm text-gray-600">Expected Completion</p>
                    <p className="font-medium text-gray-900">{project.deliveryDate}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Units Section */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Units</h2>
              <div className="space-y-6">
                {units.map((unit) => (
                  <div key={unit.id} className="border-b border-gray-200 pb-6 last:border-b-0 last:pb-0">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-1">{unit.beds}</h3>
                        <p className="text-sm text-gray-600">from</p>
                        <p className="text-xl font-bold text-gray-900">{unit.price}</p>
                        {unit.sizeRange ? (
                          <p className="text-sm text-gray-600 mt-1">{unit.sizeRange}</p>
                        ) : (
                          <p className="text-sm text-gray-600 mt-1">{unit.size}</p>
                        )}
                      </div>
                      <button className="bg-primary-500 hover:bg-primary-600 text-white px-4 py-2 rounded-lg text-sm font-medium">
                        Inquire
                      </button>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-gray-200">
                            <th className="text-left py-2 text-gray-700 font-medium">Layout type</th>
                            <th className="text-left py-2 text-gray-700 font-medium">Size (sqft)</th>
                            <th className="text-left py-2 text-gray-700 font-medium">No. of Bathrooms</th>
                            <th className="text-left py-2 text-gray-700 font-medium">Floor plan</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td className="py-2 text-gray-900">Type 1</td>
                            <td className="py-2 text-gray-900">{unit.size}</td>
                            <td className="py-2 text-gray-900">{unit.bathrooms}</td>
                            <td className="py-2">
                              <span className="text-gray-400">-</span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* About the Project */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">About the project</h2>
              <div className="prose prose-sm max-w-none text-gray-700 space-y-4">
                <p>
                  {project.name} is a brand new luxury development by {project.developer || 'leading developer'} featuring exclusive 
                  {project.propertyType ? ` ${project.propertyType.toLowerCase()}` : ' residential'} units. 
                  This project represents modern architectural excellence combined with timeless elegance, creating a living environment 
                  that's not merely a home but a legacy.
                </p>
                <p>
                  Nestled within a prime location in {project.city}, {project.location}, this development offers residents 
                  spacious living areas with high-quality finishes. Each unit features expansive windows, polished marble floors, 
                  and seamless indoor-outdoor transitions that ensure every moment is encapsulated in beauty and openness.
                </p>
                <p>
                  The project features meticulously designed layouts that embody exclusivity, privacy, and understated opulence. 
                  With private gardens, landscaped areas, and walking paths, this is more than a residence; it is an environment 
                  where each day breathes the rhythm of luxury, nature, and modern living.
                </p>
              </div>
            </div>

            {/* Masterplan */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Masterplan</h2>
              <div className="bg-gray-200 rounded-lg h-64 flex items-center justify-center">
                <div className="text-center">
                  <Map className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-600">Masterplan view coming soon</p>
                </div>
              </div>
              <button className="mt-4 text-primary-500 hover:text-primary-600 font-medium text-sm">
                View Project master plan
              </button>
            </div>

            {/* Location */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Location</h2>
              <div className="bg-gray-200 rounded-lg h-64 flex items-center justify-center mb-4">
                <div className="text-center">
                  <Map className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-600">Map view coming soon</p>
                </div>
              </div>
              <p className="text-gray-700">
                {project.city}, {project.location}
              </p>
              <button className="mt-2 text-primary-500 hover:text-primary-600 font-medium text-sm">
                View on map
              </button>
            </div>

            {/* Amenities */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Amenities</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {amenities.map((amenity, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-primary-500" />
                    <span className="text-gray-700 text-sm">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQ */}
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Frequently asked questions</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    When is {project.name}'s Delivery date?
                  </h3>
                  <p className="text-gray-700 text-sm">
                    The delivery date for {project.name} is scheduled for {project.deliveryDate}. 
                    By this time, the units will be completed and ready for handover.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    Where is {project.name} Located?
                  </h3>
                  <p className="text-gray-700 text-sm">
                    {project.name} is located in {project.city}, within {project.location}.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    What is {project.name}'s starting price?
                  </h3>
                  <p className="text-gray-700 text-sm">
                    The starting price for {project.name} is {project.launchPrice || project.price}.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <div className="bg-primary-500 rounded-lg p-6 text-white mb-6">
                <h3 className="font-bold text-lg mb-4">Get in touch now for more information.</h3>
                <button className="w-full bg-white text-primary-500 font-medium px-4 py-3 rounded-lg hover:bg-gray-100 flex items-center justify-center gap-2">
                  <MessageCircle className="h-5 w-5" />
                  WhatsApp
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}


