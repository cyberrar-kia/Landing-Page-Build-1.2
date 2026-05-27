'use client'
import { Instagram, MessageCircle, Mail, Phone } from 'lucide-react'

// ⬇️ UPDATE these
const INSTAGRAM_URL = 'https://instagram.com/your_handle'
const WHATSAPP_NUMBER = '2348000000000'
const EMAIL = 'hello@yourdomain.com'

const scrollTo = (href) => {
  const el = document.querySelector(href)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

export default function Footer() {
  return (
    <footer
      id="footer"
      className="border-t border-white/5 pt-16 pb-8 px-4"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-[#fe2c55] flex items-center justify-center">
                <span className="text-white font-black text-sm" style={{ fontFamily: 'Syne, sans-serif' }}>T</span>
              </div>
              <span
                className="text-white font-bold text-lg"
                style={{ fontFamily: 'Syne, sans-serif' }}
              >
                TikTok Ads Mastery
              </span>
            </div>
            <p
              className="text-white/40 text-sm leading-relaxed max-w-xs"
              style={{ fontFamily: 'DM Sans, sans-serif' }}
            >
              Nigeria's most practical TikTok Ads course. Learn to run profitable ads,
              get clients, and build a high-income skill from scratch.
            </p>
            <div className="flex gap-3 mt-6">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/5 hover:bg-[#fe2c55]/15 border border-white/10 hover:border-[#fe2c55]/30 flex items-center justify-center transition-all duration-200"
              >
                <Instagram className="w-4 h-4 text-white/60" />
              </a>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/5 hover:bg-[#25d366]/15 border border-white/10 hover:border-[#25d366]/30 flex items-center justify-center transition-all duration-200"
              >
                <MessageCircle className="w-4 h-4 text-white/60" />
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className="w-10 h-10 rounded-xl bg-white/5 hover:bg-[#4d96ff]/15 border border-white/10 hover:border-[#4d96ff]/30 flex items-center justify-center transition-all duration-200"
              >
                <Mail className="w-4 h-4 text-white/60" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              className="text-white font-semibold text-sm mb-4"
              style={{ fontFamily: 'Syne, sans-serif' }}
            >
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { label: 'Home', href: '#hero' },
                { label: 'Course Content', href: '#curriculum' },
                { label: 'Testimonials', href: '#testimonials' },
                { label: 'Pricing', href: '#pricing' },
              ].map(({ label, href }) => (
                <li key={label}>
                  <button
                    onClick={() => scrollTo(href)}
                    className="text-white/40 hover:text-white text-sm transition-colors"
                    style={{ fontFamily: 'DM Sans, sans-serif' }}
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="text-white font-semibold text-sm mb-4"
              style={{ fontFamily: 'Syne, sans-serif' }}
            >
              Contact
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-white/40 hover:text-white text-sm transition-colors"
                  style={{ fontFamily: 'DM Sans, sans-serif' }}
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#25d366]" />
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-white/40 hover:text-white text-sm transition-colors"
                  style={{ fontFamily: 'DM Sans, sans-serif' }}
                >
                  <Instagram className="w-3.5 h-3.5 text-[#fe2c55]" />
                  Instagram DM
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${EMAIL}`}
                  className="flex items-center gap-2 text-white/40 hover:text-white text-sm transition-colors"
                  style={{ fontFamily: 'DM Sans, sans-serif' }}
                >
                  <Mail className="w-3.5 h-3.5 text-[#4d96ff]" />
                  {EMAIL}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p
            className="text-white/25 text-xs"
            style={{ fontFamily: 'DM Sans, sans-serif' }}
          >
            © {new Date().getFullYear()} TikTok Ads Mastery. All rights reserved.
          </p>
          <p
            className="text-white/20 text-xs"
            style={{ fontFamily: 'DM Sans, sans-serif' }}
          >
            This course is not affiliated with TikTok or ByteDance Ltd.
          </p>
        </div>
      </div>
    </footer>
  )
}
