'use client'
import { useState, useEffect } from 'react'
import { Menu, X, MessageCircle } from 'lucide-react'

const links = [
  { label: 'Home', href: '#hero' },
  { label: 'Course Content', href: '#curriculum' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#footer' },
]

// ⬇️ UPDATE this WhatsApp number
const WHATSAPP_NUMBER = '2348000000000'
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=Hi!%20I%20already%20registered%20for%20the%20TikTok%20Ads%20Course%20and%20need%20access.`

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (href) => {
    setMenuOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-black/80 backdrop-blur-xl border-b border-white/5 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Logo */}
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => scrollTo('#hero')}
        >
          <div className="w-8 h-8 rounded-lg bg-[#fe2c55] flex items-center justify-center">
            <span className="text-white font-bold text-sm" style={{ fontFamily: 'Syne, sans-serif' }}>T</span>
          </div>
          <span
            className="text-white font-bold text-base hidden sm:block"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            TikTok Ads<span className="text-[#fe2c55]">.</span>
          </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <button
              key={link.label}
              onClick={() => scrollTo(link.href)}
              className="text-sm text-white/60 hover:text-white transition-colors duration-200"
              style={{ fontFamily: 'DM Sans, sans-serif' }}
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Right CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-white/70 hover:text-white border border-white/10 hover:border-white/25 px-4 py-2 rounded-full transition-all duration-200"
            style={{ fontFamily: 'DM Sans, sans-serif' }}
          >
            <MessageCircle className="w-4 h-4" />
            Already Registered?
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-white p-1"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-black/95 backdrop-blur-xl border-b border-white/5 py-4 px-6">
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollTo(link.href)}
                className="text-left text-base text-white/70 hover:text-white transition-colors"
                style={{ fontFamily: 'DM Sans, sans-serif' }}
              >
                {link.label}
              </button>
            ))}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-[#fe2c55] mt-2"
              style={{ fontFamily: 'DM Sans, sans-serif' }}
            >
              <MessageCircle className="w-4 h-4" />
              Already Registered? Send DM
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
