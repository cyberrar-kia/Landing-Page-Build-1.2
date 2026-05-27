'use client'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { CheckCircle2, MessageCircle, Instagram } from 'lucide-react'
import { Suspense } from 'react'

// ⬇️ UPDATE these
const WHATSAPP_NUMBER = '2348000000000'
const INSTAGRAM_URL = 'https://instagram.com/your_handle'

const WA_MESSAGE = encodeURIComponent(
  "Hi! I just paid for the TikTok Ads Mastery Course and I'd like to get access. Here's my name: "
)

function SuccessContent() {
  const searchParams = useSearchParams()
  const name = searchParams.get('name') || 'Student'
  const ref = searchParams.get('ref') || ''
  const [show, setShow] = useState(false)

  useEffect(() => {
    setTimeout(() => setShow(true), 100)
  }, [])

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-4 py-16"
      style={{ background: '#010101' }}
    >
      {/* Background glow */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[#fe2c55] opacity-[0.06] blur-[120px]" />
      </div>

      <div
        className="relative max-w-md w-full text-center"
        style={{
          opacity: show ? 1 : 0,
          transform: show ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.7s ease',
        }}
      >
        {/* Success icon */}
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 rounded-full bg-[#fe2c55]/15 border-2 border-[#fe2c55]/30 flex items-center justify-center">
            <CheckCircle2 className="w-10 h-10 text-[#fe2c55]" />
          </div>
        </div>

        {/* Headline */}
        <h1
          className="text-white text-4xl font-black mb-2"
          style={{ fontFamily: 'Syne, sans-serif' }}
        >
          Payment Successful! 🎉
        </h1>
        <p
          className="text-white/50 text-base mb-8 leading-relaxed"
          style={{ fontFamily: 'DM Sans, sans-serif' }}
        >
          Welcome to the <strong className="text-white">TikTok Ads Mastery Course</strong>,{' '}
          {name}! Your payment has been confirmed.
        </p>

        {/* Ref */}
        {ref && (
          <div className="mb-8 bg-white/5 border border-white/10 rounded-xl px-5 py-3">
            <p className="text-white/40 text-xs mb-1" style={{ fontFamily: 'DM Sans, sans-serif' }}>
              Payment Reference
            </p>
            <p className="text-white text-sm font-mono">{ref}</p>
          </div>
        )}

        {/* What's next */}
        <div className="bg-white/3 border border-white/8 rounded-2xl p-6 mb-8 text-left">
          <h3
            className="text-white font-bold text-base mb-4"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            What happens next?
          </h3>
          <ol className="space-y-3">
            {[
              'Click the button below to send us a DM',
              'Share your name and payment reference',
              'Get immediate access to the full course',
            ].map((step, i) => (
              <li key={i} className="flex items-start gap-3">
                <div
                  className="w-5 h-5 rounded-full bg-[#fe2c55] flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold text-white"
                  style={{ fontFamily: 'Syne, sans-serif' }}
                >
                  {i + 1}
                </div>
                <span
                  className="text-white/60 text-sm"
                  style={{ fontFamily: 'DM Sans, sans-serif' }}
                >
                  {step}
                </span>
              </li>
            ))}
          </ol>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col gap-3">
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WA_MESSAGE}${encodeURIComponent(name)}%2C%20Reference%3A%20${ref}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary w-full py-4 rounded-2xl text-base flex items-center justify-center gap-3"
            style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700 }}
          >
            <MessageCircle className="w-5 h-5" />
            Send DM on WhatsApp to Get Access
          </a>

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-4 rounded-2xl text-base flex items-center justify-center gap-3 border border-white/10 hover:border-white/20 text-white/70 hover:text-white transition-all duration-200"
            style={{ fontFamily: 'Syne, sans-serif', fontWeight: 600 }}
          >
            <Instagram className="w-5 h-5" />
            Or DM on Instagram
          </a>
        </div>

        <p
          className="text-white/25 text-xs mt-8"
          style={{ fontFamily: 'DM Sans, sans-serif' }}
        >
          Having trouble? Email us or send a WhatsApp message with your payment reference.
        </p>
      </div>
    </div>
  )
}

export default function SuccessPage() {
  return (
    <Suspense fallback={<div style={{ background: '#010101', minHeight: '100vh' }} />}>
      <SuccessContent />
    </Suspense>
  )
}
