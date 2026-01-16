'use client'

import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import { TrendingUp, BarChart3, FileText, Calendar } from 'lucide-react'

export default function InsightsPage() {
  const insights = [
    {
      icon: TrendingUp,
      title: 'Market Trends',
      description: 'Latest market trends and analysis for real estate in Sri Lanka.',
      date: 'Dec 2024',
    },
    {
      icon: BarChart3,
      title: 'Price Index',
      description: 'Comprehensive price index data for different property types and locations.',
      date: 'Nov 2024',
    },
    {
      icon: FileText,
      title: 'Market Reports',
      description: 'Detailed market reports and forecasts for investors and buyers.',
      date: 'Oct 2024',
    },
    {
      icon: Calendar,
      title: 'Market Updates',
      description: 'Regular updates on market conditions and property news.',
      date: 'Ongoing',
    },
  ]

  const articles = [
    {
      title: 'Real Estate Market Outlook 2025',
      excerpt: 'An in-depth analysis of the real estate market trends expected in 2025.',
      date: 'December 15, 2024',
      category: 'Market Analysis',
    },
    {
      title: 'Best Investment Areas in Colombo',
      excerpt: 'Discover the top investment opportunities in Colombo for 2025.',
      date: 'December 10, 2024',
      category: 'Investment Guide',
    },
    {
      title: 'Understanding Property Taxes in Sri Lanka',
      excerpt: 'A comprehensive guide to property taxes and regulations.',
      date: 'December 5, 2024',
      category: 'Legal Guide',
    },
  ]

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Market Insights</h1>
          <p className="text-lg text-gray-600 mb-12">
            Stay informed with the latest market trends, reports, and analysis.
          </p>

          {/* Insights Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {insights.map((insight, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow">
                <insight.icon className="h-10 w-10 text-primary-500 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{insight.title}</h3>
                <p className="text-sm text-gray-600 mb-3">{insight.description}</p>
                <p className="text-xs text-gray-500">Last updated: {insight.date}</p>
              </div>
            ))}
          </div>

          {/* Articles Section */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Latest Articles</h2>
            <div className="space-y-6">
              {articles.map((article, index) => (
                <div key={index} className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <span className="inline-block px-3 py-1 bg-primary-50 text-primary-600 text-xs rounded-full mb-2">
                        {article.category}
                      </span>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">{article.title}</h3>
                      <p className="text-gray-600 mb-3">{article.excerpt}</p>
                      <p className="text-sm text-gray-500">{article.date}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}


