'use client'

const items = [
  '🚀 500+ Students Enrolled',
  '⭐ 4.9 Star Rating',
  '💰 Students Making Money with TikTok Ads',
  '📱 Beginner-Friendly Course',
  '🎯 Real Campaign Walkthroughs',
  '💼 Learn to Get Clients',
  '📈 Scale Profitable Ads',
  '🔥 Nigeria\'s #1 TikTok Ads Course',
]

export default function Marquee() {
  const doubled = [...items, ...items]

  return (
    <div className="relative py-4 overflow-hidden border-y border-white/5 bg-white/[0.02]">
      <div className="flex overflow-hidden">
        <div className="marquee-track">
          {doubled.map((item, i) => (
            <span
              key={i}
              className="flex items-center gap-3 text-sm text-white/50 shrink-0"
              style={{ fontFamily: 'DM Sans, sans-serif' }}
            >
              {item}
              <span className="w-1 h-1 rounded-full bg-[#fe2c55] shrink-0" />
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
