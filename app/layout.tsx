import type { Metadata, Viewport } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar' // <--- This line is missing on your GitHub

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="font-ui antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Navbar /> {/* <--- This tag is also missing on your GitHub */}
        {children}
      </body>
    </html>
  )
}
