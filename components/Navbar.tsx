'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/recipes', label: 'Recipes' },
  { href: '/blog', label: 'Blog' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  return (
    <header className="site-navbar sticky top-0 z-50 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 transition-colors">
      <div className="container flex items-center justify-between h-20">
        {/* Brand Logo & Name (Concept 5: Editorial Monogram CS&S) */}
        <Link href="/" className="flex items-center gap-3.5 group focus-visible">
          <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg" className="group-hover:scale-105 transition-transform flex-shrink-0 shadow-sm rounded-full">
            <circle cx="22" cy="22" r="22" fill="#3D3D3D" />
            <text x="22" y="25" fontFamily="Playfair Display, Georgia, serif" fontSize="15" fontWeight="700" fill="#EF9F27" textAnchor="middle">CS&amp;S</text>
            <path d="M13 31 Q22 27 31 31" stroke="#1D9E75" strokeWidth="2" fill="none" strokeLinecap="round" />
          </svg>
          <div className="flex flex-col">
            <span className="font-display font-semibold text-lg md:text-xl text-charcoal dark:text-white leading-tight group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
              Caribbean Spice & Spirit
            </span>
            <span className="text-xs text-gray-500 dark:text-gray-400 font-ui tracking-wide">
              Authentic Island Flavors
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
          {navLinks.map((link) => {
            const isActive = pathname === link.href || (link.href !== '/' && pathname?.startsWith(link.href))
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`font-ui text-base font-medium transition-colors hover:text-teal-600 dark:hover:text-teal-400 ${
                  isActive
                    ? 'text-teal-600 dark:text-teal-400 border-b-2 border-teal-600 dark:border-teal-400 pb-1'
                    : 'text-charcoal dark:text-gray-200'
                }`}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:flex items-center gap-4">
          <Link href="/recipes" className="btn btn-primary text-sm px-5 py-2.5">
            Explore Recipes
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-lg text-charcoal dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors focus-visible"
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 px-6 py-6 space-y-4 shadow-lg animate-fade-in">
          <nav className="flex flex-col space-y-3" aria-label="Mobile navigation">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href !== '/' && pathname?.startsWith(link.href))
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`font-ui text-lg font-medium px-3 py-2 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-teal-50 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400 font-semibold'
                      : 'text-charcoal dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800'
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}
          </nav>
          <div className="pt-4 border-t border-gray-100 dark:border-gray-800">
            <Link
              href="/recipes"
              onClick={() => setMobileMenuOpen(false)}
              className="btn btn-primary w-full text-center py-3"
            >
              Explore Recipes
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}