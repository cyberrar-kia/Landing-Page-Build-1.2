'use client'
import { useState, useEffect } from 'react'
import { X, Lock, Loader2 } from 'lucide-react'
import { openPaystack, COURSE_PRICE_KOBO } from '../lib/paystack'
import { useRouter } from 'next/navigation'

export default function EnrollModal({ isOpen, onClose }) {
  const router = useRouter()
  const [form, setForm] = useState({ name: '', email: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  if (!isOpen) return null

  const handleSubmit = () => {
    setError('')
    if (!form.name.trim()) { setError('Please enter your full name'); return }
    if (!form.email.trim() || !form.email.includes('@')) { setError('Please enter a valid email'); return }

    setLoading(true)

    openPaystack({
      email: form.email,
      name: form.name,
      onSuccess: (response) => {
        setLoading(false)
        onClose()
        router.push(`/success?ref=${response.reference}&name=${encodeURIComponent(form.name)}`)
      },
      onClose: () => {
        setLoading(false)
      },
    })
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(12px)' }}
    >
      <div
        className="relative w-full max-w-md rounded-3xl border border-white/10 p-8"
        style={{ background: '#0d0d0d' }}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
        >
          <X className="w-4 h-4 text-white/60" />
        </button>

        {/* Title */}
        <div className="mb-6">
          <div className="w-12 h-12 rounded-2xl bg-[#fe2c55] flex items-center justify-center mb-4">
            <span className="text-white text-2xl">🚀</span>
          </div>
          <h2
            className="text-white text-2xl font-bold"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Enroll in the Course
          </h2>
          <p
            className="text-white/50 text-sm mt-1"
            style={{ fontFamily: 'DM Sans, sans-serif' }}
          >
            Enter your details to proceed to secure payment
          </p>
        </div>

        {/* Form */}
        <div className="space-y-4">
          <div>
            <label
              className="block text-white/60 text-sm mb-2"
              style={{ fontFamily: 'DM Sans, sans-serif' }}
            >
              Full Name
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g. Chisom Okafor"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/25 outline-none focus:border-[#fe2c55] transition-colors text-sm"
              style={{ fontFamily: 'DM Sans, sans-serif' }}
            />
          </div>

          <div>
            <label
              className="block text-white/60 text-sm mb-2"
              style={{ fontFamily: 'DM Sans, sans-serif' }}
            >
              Email Address
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@example.com"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/25 outline-none focus:border-[#fe2c55] transition-colors text-sm"
              style={{ fontFamily: 'DM Sans, sans-serif' }}
            />
          </div>

          {error && (
            <p className="text-red-400 text-xs" style={{ fontFamily: 'DM Sans, sans-serif' }}>
              {error}
            </p>
          )}

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="btn-primary w-full py-4 rounded-xl text-base flex items-center justify-center gap-2"
            style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700 }}
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Redirecting to Payment...
              </>
            ) : (
              <>
                <Lock className="w-4 h-4" />
                Pay ₦25,000 Securely
              </>
            )}
          </button>

          <div className="flex items-center justify-center gap-2 mt-3">
            <Lock className="w-3 h-3 text-white/25" />
            <span
              className="text-white/30 text-xs"
              style={{ fontFamily: 'DM Sans, sans-serif' }}
            >
              Secured by Paystack · SSL Encrypted
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
