'use client'
import { useEffect, useRef } from 'react'
import { Play, Star, Users, TrendingUp, ChevronDown } from 'lucide-react'

// ⬇️ UPDATE these values
const COURSE_PRICE = 25000
const PAYSTACK_KEY = 'pk_live_XXXXXXXXXXXXXXXXXXXX' // Replace with your Paystack public key

const STATS = [
  { icon: Users, value: '500+', label: 'Students Enrolled' },
  { icon: Star, value: '4.9★', label: 'Course Rating' },
  { icon: TrendingUp, value: '10+', label: 'Modules' },
]

export default function Hero({ onEnroll }) {
  const heroRef = useRef(null)

  useEffect(() => {
    const items = heroRef.current?.querySelectorAll('.hero-item')
    items?.forEach((el, i) => {
      setTimeout(() => {
        el.style.opacity = '1'
        el.style.transform = 'translateY(0)'
      }, 150 * i)
    })
  }, [])

  const scrollTo = (href) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen flex flex-col items-center justify-center px-4 pt-24 pb-16 overflow-hidden"
    >
      {/* Background effects */}
      <div className="absolute inset-0 bg-hero-glow pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#fe2c55] opacity-[0.04] blur-[120px] pointer-events-none" />
      <div className="absolute top-20 right-20 w-64 h-64 rounded-full bg-purple-500 opacity-[0.04] blur-[100px] pointer-events-none" />

      {/* Floating badge */}
      <div
        className="hero-item mb-8 flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full"
        style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease' }}
      >
        <div className="flex -space-x-1">
          {['#fe2c55', '#ff8c42', '#ffd93d'].map((c, i) => (
            <div key={i} className="w-5 h-5 rounded-full border-2 border-black" style={{ background: c }} />
          ))}
        </div>
        <span className="text-white/70 text-xs" style={{ fontFamily: 'DM Sans, sans-serif' }}>
          Trusted by students and business owners
        </span>
        <span className="text-xs text-[#fe2c55] font-semibold" style={{ fontFamily: 'Syne, sans-serif' }}>★ 4.9</span>
      </div>

      {/* Main headline */}
      <h1
        className="hero-item text-center max-w-4xl mx-auto leading-[1.08] tracking-tight"
        style={{
          fontFamily: 'Syne, sans-serif',
          fontWeight: 800,
          fontSize: 'clamp(2.2rem, 7vw, 5rem)',
          opacity: 0,
          transform: 'translateY(30px)',
          transition: 'all 0.7s ease',
        }}
      >
        Learn How To Run{' '}
        <span
          style={{
            background: 'linear-gradient(135deg, #fe2c55 0%, #ff6b6b 50%, #ffd93d 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          Profitable TikTok Ads
        </span>{' '}
        For Businesses
      </h1>

      {/* Subheadline */}
      <p
        className="hero-item text-center max-w-xl mx-auto mt-6 text-base sm:text-lg leading-relaxed"
        style={{
          fontFamily: 'DM Sans, sans-serif',
          color: 'rgba(255,255,255,0.6)',
          opacity: 0,
          transform: 'translateY(20px)',
          transition: 'all 0.6s ease',
        }}
      >
        Master TikTok advertising from scratch. Learn how to run ads, get clients,
        grow businesses, and make real money with TikTok — even as a complete beginner.
      </p>

      {/* Price + CTA */}
      <div
        className="hero-item mt-10 flex flex-col sm:flex-row items-center gap-4"
        style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease' }}
      >
        <div className="text-center sm:text-left">
          <div className="text-white/40 text-sm line-through" style={{ fontFamily: 'DM Sans, sans-serif' }}>
            ₦30,000
          </div>
          <div
            className="text-white font-bold text-3xl"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            ₦25,000
          </div>
        </div>

        <button
          onClick={onEnroll}
          className="btn-primary px-8 py-4 rounded-2xl text-base sm:text-lg"
          style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700 }}
        >
          🚀 Enroll Now — ₦25,000
        </button>

        <button
          onClick={() => scrollTo('#curriculum')}
          className="flex items-center gap-2 text-white/50 hover:text-white text-sm transition-colors"
          style={{ fontFamily: 'DM Sans, sans-serif' }}
        >
          <Play className="w-4 h-4 fill-current" />
          See Course Content
        </button>
      </div>

      {/* Stats row */}
      <div
        className="hero-item mt-14 flex flex-wrap justify-center gap-8 sm:gap-16"
        style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease' }}
      >
        {STATS.map(({ icon: Icon, value, label }) => (
          <div key={label} className="flex flex-col items-center gap-1">
            <Icon className="w-5 h-5 text-[#fe2c55] mb-1" />
            <span
              className="text-white text-xl font-bold"
              style={{ fontFamily: 'Syne, sans-serif' }}
            >
              {value}
            </span>
            <span className="text-white/40 text-xs" style={{ fontFamily: 'DM Sans, sans-serif' }}>
              {label}
            </span>
          </div>
        ))}
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-30">
        <span className="text-xs text-white" style={{ fontFamily: 'DM Sans, sans-serif' }}>Scroll</span>
        <ChevronDown className="w-4 h-4 text-white animate-bounce" />
      </div>
    </section>
  )
}
