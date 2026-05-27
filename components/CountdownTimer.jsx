'use client'
import { useState, useEffect } from 'react'
import { Flame, Clock } from 'lucide-react'

const SEVEN_HOURS = 7 * 60 * 60 // 25200 seconds
const STORAGE_KEY = 'tktk_timer_end'

function getSecondsLeft() {
  if (typeof window === 'undefined') return SEVEN_HOURS
  const stored = localStorage.getItem(STORAGE_KEY)
  if (!stored) return null
  const secondsLeft = Math.floor((parseInt(stored) - Date.now()) / 1000)
  return secondsLeft > 0 ? secondsLeft : 0
}

function setNewTimer() {
  const endTime = Date.now() + SEVEN_HOURS * 1000
  localStorage.setItem(STORAGE_KEY, endTime.toString())
  return SEVEN_HOURS
}

function pad(n) {
  return String(n).padStart(2, '0')
}

export default function CountdownTimer({ onEnroll }) {
  const [seconds, setSeconds] = useState(SEVEN_HOURS)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    // Initialize timer from localStorage or start fresh
    const existing = getSecondsLeft()
    const initial = existing === null || existing === 0 ? setNewTimer() : existing
    setSeconds(initial)
    setMounted(true)

    const interval = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          // Auto-reset
          setNewTimer()
          return SEVEN_HOURS
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  const h = Math.floor(seconds / 3600)
  const m = Math.floor((seconds % 3600) / 60)
  const s = seconds % 60

  // Pulse red when under 30 minutes
  const urgent = seconds < 30 * 60

  if (!mounted) return null

  return (
    <div
      className={`w-full py-2.5 px-4 flex items-center justify-center gap-3 flex-wrap text-center transition-all duration-500 ${
        urgent ? 'bg-[#fe2c55]' : 'bg-[#fe2c55]/10 border-b border-[#fe2c55]/20'
      }`}
    >
      {/* Icon */}
      <div className="flex items-center gap-1.5">
        <Flame
          className={`w-4 h-4 ${urgent ? 'text-white animate-pulse' : 'text-[#fe2c55]'}`}
          fill="currentColor"
        />
        <span
          className={`text-xs sm:text-sm font-semibold ${urgent ? 'text-white' : 'text-white/80'}`}
          style={{ fontFamily: 'Syne, sans-serif' }}
        >
          {urgent ? '⚠️ Offer Expires Very Soon!' : '🔥 Special Price Ends In:'}
        </span>
      </div>

      {/* Timer blocks */}
      <div className="flex items-center gap-1.5">
        {[
          { value: pad(h), label: 'HRS' },
          { value: pad(m), label: 'MIN' },
          { value: pad(s), label: 'SEC' },
        ].map(({ value, label }, i) => (
          <div key={label} className="flex items-center gap-1.5">
            <div
              className={`flex flex-col items-center justify-center w-10 h-10 rounded-lg font-black text-base leading-none ${
                urgent
                  ? 'bg-white/20 text-white'
                  : 'bg-[#fe2c55]/20 text-white border border-[#fe2c55]/30'
              }`}
              style={{ fontFamily: 'Syne, sans-serif' }}
            >
              <span>{value}</span>
              <span
                className={`text-[9px] font-semibold mt-0.5 ${urgent ? 'text-white/70' : 'text-white/40'}`}
                style={{ fontFamily: 'DM Sans, sans-serif' }}
              >
                {label}
              </span>
            </div>
            {i < 2 && (
              <span
                className={`text-base font-black pb-2 ${urgent ? 'text-white/80' : 'text-[#fe2c55]'}`}
                style={{ fontFamily: 'Syne, sans-serif' }}
              >
                :
              </span>
            )}
          </div>
        ))}
      </div>

      {/* CTA */}
      <button
        onClick={onEnroll}
        className={`text-xs sm:text-sm font-bold px-4 py-1.5 rounded-full transition-all duration-200 ${
          urgent
            ? 'bg-white text-[#fe2c55] hover:bg-white/90'
            : 'bg-[#fe2c55] text-white hover:bg-[#e0253c]'
        }`}
        style={{ fontFamily: 'Syne, sans-serif' }}
      >
        Enroll Now →
      </button>
    </div>
  )
}
