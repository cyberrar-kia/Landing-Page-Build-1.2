'use client'
import { CheckCircle2, Zap } from 'lucide-react'

// ⬇️ UPDATE these
const WHATSAPP_NUMBER = '2348000000000'
const INSTAGRAM_URL = 'https://instagram.com/your_handle'

const FEATURES = [
  'Full Course Access (9 Modules, 37 Lessons)',
  'TikTok Ads Manager Walkthrough',
  'Audience Targeting Masterclass',
  'Ad Creative Strategy Framework',
  'Pixel & Conversion Setup Guide',
  'Scaling Playbook for Profitable Ads',
  'Client Acquisition Scripts & Templates',
  'Real Campaign Walkthroughs',
  'Lifetime Access — Learn at Your Own Pace',
  'Lifetime Updates — Always Up to Date',
  'Private Community Access',
  'Direct Support via WhatsApp/DM',
]

export default function Pricing({ onEnroll }) {
  return (
    <section id="pricing" className="py-24 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <span
            className="text-[#fe2c55] text-sm font-semibold tracking-widest uppercase"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Pricing
          </span>
          <h2
            className="mt-3 text-white text-3xl sm:text-4xl md:text-5xl font-bold"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            One Price. Full Access.
          </h2>
          <p
            className="mt-4 text-white/50 text-base"
            style={{ fontFamily: 'DM Sans, sans-serif' }}
          >
            No subscriptions. No hidden fees. Pay once, learn forever.
          </p>
        </div>

        {/* Pricing card */}
        <div className="relative rounded-3xl overflow-hidden">
          {/* Gradient border */}
          <div
            className="absolute inset-0 rounded-3xl p-px"
            style={{
              background: 'linear-gradient(135deg, #fe2c55 0%, rgba(255,107,107,0.5) 50%, rgba(77,150,255,0.3) 100%)',
            }}
          />
          <div
            className="relative rounded-3xl p-8 sm:p-10"
            style={{ background: '#0d0d0d' }}
          >
            {/* Badge */}
            <div className="flex items-center justify-between flex-wrap gap-3 mb-8">
              <div className="flex items-center gap-2 bg-[#fe2c55]/10 border border-[#fe2c55]/30 px-3 py-1.5 rounded-full">
                <Zap className="w-3.5 h-3.5 text-[#fe2c55] fill-current" />
                <span
                  className="text-[#fe2c55] text-xs font-bold"
                  style={{ fontFamily: 'Syne, sans-serif' }}
                >
                  MOST POPULAR
                </span>
              </div>
              <span
                className="text-white/30 text-sm line-through"
                style={{ fontFamily: 'DM Sans, sans-serif' }}
              >
                ₦30,000
              </span>
            </div>

            {/* Price */}
            <div className="mb-8">
              <div className="flex items-end gap-2">
                <span
                  className="text-5xl sm:text-6xl font-black text-white"
                  style={{ fontFamily: 'Syne, sans-serif' }}
                >
                  ₦25,000
                </span>
                <span
                  className="text-white/40 text-sm mb-3"
                  style={{ fontFamily: 'DM Sans, sans-serif' }}
                >
                  one-time
                </span>
              </div>
              <p
                className="text-white/40 text-sm mt-1"
                style={{ fontFamily: 'DM Sans, sans-serif' }}
              >
                Full TikTok Ads Mastery Course
              </p>
            </div>

            {/* Features */}
            <ul className="space-y-3 mb-10">
              {FEATURES.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#fe2c55] mt-0.5 shrink-0" />
                  <span
                    className="text-white/70 text-sm"
                    style={{ fontFamily: 'DM Sans, sans-serif' }}
                  >
                    {feature}
                  </span>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <button
              onClick={onEnroll}
              className="btn-primary w-full py-5 rounded-2xl text-lg"
              style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700 }}
            >
              🚀 Enroll Now — ₦25,000
            </button>

            <p
              className="text-center text-white/30 text-xs mt-4"
              style={{ fontFamily: 'DM Sans, sans-serif' }}
            >
              Secure payment via Paystack · SSL Encrypted · Instant Access
            </p>
          </div>
        </div>

        {/* Guarantee */}
        <div className="mt-8 text-center glass-card rounded-2xl p-6">
          <div className="text-3xl mb-2">🛡️</div>
          <h3
            className="text-white font-bold text-base mb-2"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            You're Protected
          </h3>
          <p
            className="text-white/40 text-sm leading-relaxed"
            style={{ fontFamily: 'DM Sans, sans-serif' }}
          >
            If you watch the course and don't find the content valuable,
            reach out within 7 days and we'll resolve it. We stand behind our content.
          </p>
        </div>
      </div>
    </section>
  )
}
