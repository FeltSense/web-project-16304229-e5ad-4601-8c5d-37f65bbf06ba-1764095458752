'use client'

import { useState } from 'react'
import { Sora } from 'next/font/google'

const sora = Sora({ subsets: ['latin'] })

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" className={`${sora.className} text-2xl font-bold text-white hover:text-indigo-400 transition-colors duration-300`}>
            AI Toys
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <a 
              href="#services" 
              className="text-slate-300 hover:text-white font-medium transition-colors duration-300"
            >
              Features
            </a>
            <a 
              href="#pricing" 
              className="text-slate-300 hover:text-white font-medium transition-colors duration-300"
            >
              Pricing
            </a>
            <a 
              href="#testimonials" 
              className="text-slate-300 hover:text-white font-medium transition-colors duration-300"
            >
              Testimonials
            </a>
            <a 
              href="#contact" 
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl px-6 py-3 transition-all duration-300 shadow-sm hover:shadow-md"
            >
              Get Started
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white p-2"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-6 border-t border-slate-800/50">
            <div className="flex flex-col gap-4">
              <a 
                href="#services" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-slate-300 hover:text-white font-medium transition-colors duration-300 py-2"
              >
                Features
              </a>
              <a 
                href="#pricing" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-slate-300 hover:text-white font-medium transition-colors duration-300 py-2"
              >
                Pricing
              </a>
              <a 
                href="#testimonials" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-slate-300 hover:text-white font-medium transition-colors duration-300 py-2"
              >
                Testimonials
              </a>
              <a 
                href="#contact" 
                onClick={() => setMobileMenuOpen(false)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl px-6 py-3 transition-all duration-300 shadow-sm hover:shadow-md text-center mt-2"
              >
                Get Started
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
