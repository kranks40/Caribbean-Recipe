import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Caribbean Spice & Spirit | Authentic Caribbean Recipes & Stories',
  description: 'Discover authentic Caribbean recipes, cooking techniques, and food stories. From jerk chicken to callaloo, rum cake to roti — real flavors from the islands.',
  keywords: ['caribbean recipes', 'caribbean food', 'jerk chicken', 'callaloo', 'rum cake', 'roti', 'island cooking'],
  authors: [{ name: 'Caribbean Spice & Spirit' }],
  creator: 'Caribbean Spice & Spirit',
  publisher: 'Caribbean Spice & Spirit',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://caribbeanspiceandspirit.com',
    siteName: 'Caribbean Spice & Spirit',
    title: 'Caribbean Spice & Spirit | Authentic Caribbean Recipes & Stories',
    description: 'Discover authentic Caribbean recipes, cooking techniques, and food stories from the islands.',
    images: [
      {
        url: '/og-image.svg',
        width: 1200,
        height: 630,
        alt: 'Caribbean Spice & Spirit - Authentic Caribbean Recipes',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Caribbean Spice & Spirit',
    description: 'Authentic Caribbean recipes and food stories',
    images: ['/og-image.svg'],
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
  manifest: '/site.webmanifest',
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#EFEFEF' },
    { media: '(prefers-color-scheme: dark)', color: '#1A1A1A' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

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
        {children}
      </body>
    </html>
  )
}