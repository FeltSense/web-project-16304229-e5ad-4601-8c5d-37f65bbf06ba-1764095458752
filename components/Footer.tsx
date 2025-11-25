'use client'

import { Sparkles, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, Youtube } from 'lucide-react'

export default function Footer() {
  const productLinks = [
    { name: 'Smart Robots', href: '#services' },
    { name: 'Interactive Learning', href: '#services' },
    { name: 'Creative Kits', href: '#services' },
    { name: 'View All Products', href: '#services' }
  ];

  const companyLinks = [
    { name: 'About Us', href: '#about' },
    { name: 'Our Story', href: '#about' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' }
  ];

  const supportLinks = [
    { name: 'Help Center', href: '#contact' },
    { name: 'Safety Guidelines', href: '#contact' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'FAQ', href: '#contact' }
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Youtube, href: '#', label: 'YouTube' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' }
  ];

  return (
    <footer className="bg-slate-950 text-slate-400">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          
          {/* Brand Section - Spans 4 columns */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-indigo-600 p-2.5 rounded-xl">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-white font-['Sora']">AI Toys</span>
            </div>
            <p className="text-slate-400 mb-8 leading-relaxed max-w-sm">
              Empowering young minds with intelligent, interactive toys that inspire creativity, learning, and endless fun.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-indigo-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm text-slate-500">Email</p>
                  <a href="mailto:hello@aitoys.com" className="text-slate-300 hover:text-indigo-600 transition-colors duration-300">
                    hello@aitoys.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-indigo-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm text-slate-500">Phone</p>
                  <a href="tel:+1234567890" className="text-slate-300 hover:text-indigo-600 transition-colors duration-300">
                    +1 (234) 567-890
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-indigo-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm text-slate-500">Location</p>
                  <p className="text-slate-300">
                    San Francisco, CA
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Products Links */}
          <div className="lg:col-span-2">
            <h3 className="text-white font-semibold text-lg mb-6 font-['Sora']">Products</h3>
            <ul className="space-y-4">
              {productLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-indigo-600 transition-colors duration-300 inline-block"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2">
            <h3 className="text-white font-semibold text-lg mb-6 font-['Sora']">Company</h3>
            <ul className="space-y-4">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-indigo-600 transition-colors duration-300 inline-block"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div className="lg:col-span-2">
            <h3 className="text-white font-semibold text-lg mb-6 font-['Sora']">Support</h3>
            <ul className="space-y-4">
              {supportLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-indigo-600 transition-colors duration-300 inline-block"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Section */}
          <div className="lg:col-span-2">
            <h3 className="text-white font-semibold text-lg mb-6 font-['Sora']">Stay Updated</h3>
            <p className="text-slate-400 text-sm mb-6 leading-relaxed">
              Get the latest news and special offers delivered to your inbox.
            </p>
            <a
              href="#contact"
              className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl px-6 py-3 transition-all duration-300 shadow-sm hover:shadow-md text-sm"
            >
              Subscribe
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 mt-16 pt-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            
            {/* Copyright */}
            <p className="text-slate-500 text-sm order-2 md:order-1">
              © {new Date().getFullYear()} AI Toys. All rights reserved.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-4 order-1 md:order-2">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="bg-slate-900 hover:bg-indigo-600 p-2.5 rounded-lg transition-all duration-300 group"
                  >
                    <Icon className="w-5 h-5 text-slate-400 group-hover:text-white transition-colors duration-300" />
                  </a>
                );
              })}
            </div>

            {/* Legal Links */}
            <div className="flex items-center gap-6 text-sm order-3">
              <a href="#contact" className="text-slate-500 hover:text-indigo-600 transition-colors duration-300">
                Privacy Policy
              </a>
              <a href="#contact" className="text-slate-500 hover:text-indigo-600 transition-colors duration-300">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Accent Bar */}
      <div className="h-1 bg-gradient-to-r from-indigo-600 via-emerald-500 to-indigo-600"></div>
    </footer>
  );
}
