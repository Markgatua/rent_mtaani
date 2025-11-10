import './globals.css'
import { Inter } from 'next/font/google'
import SocialSidebar from '@/components/social/SocialSidebar'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Property Management System',
  description: 'Manage rental properties, rent collection, and tenant communication',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <SocialSidebar />
        {children}
      </body>
    </html>
  )
}

