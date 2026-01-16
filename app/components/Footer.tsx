'use client'

import { Facebook, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react'

const footerLinks = {
  propertyFinder: [
    { name: 'About us', href: '#about' },
    { name: 'Careers', href: '#careers' }
  ],
  realEstateProfessionals: [
    { name: 'Partner Hub', href: '#partner' },
    { name: 'PF Expert', href: '#expert' }
  ],
  legal: [
    { name: 'Terms & Conditions', href: '#terms' },
    { name: 'Privacy Policy', href: '#privacy' },
    { name: 'Cookies Policy', href: '#cookies' },
    { name: 'Sitemap', href: '#sitemap' }
  ]
}

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' }
]

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200">
      {/* Main Footer Content */}
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-6">
              <div className="bg-red-500 text-white px-3 py-1 rounded text-sm font-bold mr-2">
                BLOC
              </div>
              <span className="text-gray-900 font-bold text-lg">ESTATE</span>
            </div>
          </div>

          {/* Property Finder Links */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Property Finder</h3>
            <ul className="space-y-2">
              {footerLinks.propertyFinder.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-600 hover:text-gray-900 text-sm transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Real Estate Professionals Links */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Real estate professionals</h3>
            <ul className="space-y-2">
              {footerLinks.realEstateProfessionals.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-600 hover:text-gray-900 text-sm transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* App Store Badges */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Download App</h3>
            <div className="space-y-2">
              <div className="bg-gray-100 rounded px-3 py-2 text-sm text-gray-600">App Store</div>
              <div className="bg-gray-100 rounded px-3 py-2 text-sm text-gray-600">Google Play</div>
              <div className="bg-gray-100 rounded px-3 py-2 text-sm text-gray-600">AppGallery</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-200">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex flex-wrap space-x-6">
              {footerLinks.legal.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-gray-500 hover:text-gray-700 text-sm transition-colors duration-300"
                >
                  {link.name}
                </a>
              ))}
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-500">UAE</span>
                <div className="w-6 h-4 bg-gray-300 rounded"></div>
              </div>
              <span className="text-sm text-gray-500">عربي</span>
            </div>

            <div className="flex space-x-4">
              {socialLinks.map((social) => {
                const IconComponent = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    className="text-gray-400 hover:text-gray-600 transition-colors duration-300"
                    aria-label={social.label}
                  >
                    <IconComponent className="h-5 w-5" />
                  </a>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}


