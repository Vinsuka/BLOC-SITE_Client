import type { Metadata } from 'next'
import { Inter, Poppins } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })
const poppins = Poppins({ 
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-poppins'
})

export const metadata: Metadata = {
  title: 'BLOC Estate - Your Trusted Real Estate Partner in Sri Lanka',
  description: 'Discover the best properties in Sri Lanka with BLOC Estate. Find your dream home, investment property, or commercial space with our verified listings.',
  keywords: 'real estate, property, Sri Lanka, Colombo, Galle, Kandy, home, apartment, commercial property',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} ${poppins.variable}`}>
        {children}
      </body>
    </html>
  )
}



