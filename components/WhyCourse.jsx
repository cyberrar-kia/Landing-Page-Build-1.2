'use client'
import { useEffect, useRef } from 'react'
import { Flame, Globe2, DollarSign, BarChart3 } from 'lucide-react'

const REASONS = [
  {
    icon: Flame,
    title: 'TikTok Ads Are Insanely Powerful',
    body: 'TikTok now has over 1 billion active users worldwide with engagement rates 5x higher than any other platform. Businesses using TikTok ads are seeing results they could never get on Facebook or Instagram.',
    stat: '1B+ users',
    color: '#fe2c55',
  },
  {
    icon: Globe2,
    title: 'Every Business Needs TikTok',
    body: 'Whether it\'s fashion, food, beauty, coaching, real estate or e-commerce — every niche is thriving on TikTok. Businesses are desperate for someone who knows how to run their ads profitably.',
    stat: 'Every niche',
    color: '#4d96ff',
  },
  {
    icon: DollarSign,
    title: 'Now Is the Best Time to Learn',
    body: 'TikTok ads are still under-priced compared to Facebook. The CPMs are lower, competition is smaller, and the learning curve is shorter. Getting in early means dominating before the market gets crowded.',
    stat: 'Low competition',
    color: '#ffd93d',
  },
  {
    icon: BarChart3,
    title: 'Turn This Skill Into Income',
    body: 'TikTok Ads experts charge ₦50,000–₦200,000+ per month per client. With just 2–3 clients, you can replace a full-time salary. This skill is a direct path to financial freedom.',
    stat: '₦200k/client possible',
    color: '#6bcb77',
  },
]

export default function WhyCourse() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const items = entry.target.querySelectorAll('.why-item')
            items.forEach((el, i) => {
              setTimeout(() => {
                el.style.opacity = '1'
                el.style.transform = 'translateX(0)'
              }, 120 * i)
            })
          }
        })
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="why" ref={sectionRef} className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span
            className="text-[#fe2c55] text-sm font-semibold tracking-widest uppercase"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Why TikTok Ads
          </span>
          <h2
            className="mt-3 text-white text-3xl sm:text-4xl md:text-5xl font-bold"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            The Opportunity Is{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #fe2c55, #ffd93d)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Right Now
            </span>
          </h2>
        </div>

        {/* Reasons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {REASONS.map(({ icon: Icon, title, body, stat, color }) => (
            <div
              key={title}
              className="why-item glass-card rounded-2xl p-7 flex gap-5 group hover:border-white/10 transition-all duration-300"
              style={{
                opacity: 0,
                transform: 'translateX(-20px)',
                transition: 'opacity 0.6s ease, transform 0.6s ease, box-shadow 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = `0 0 40px ${color}15, 0 8px 32px rgba(0,0,0,0.4)`
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 mt-0.5"
                style={{ background: `${color}15`, border: `1px solid ${color}30` }}
              >
                <Icon className="w-6 h-6" style={{ color }} />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3
                    className="text-white font-bold text-lg leading-tight"
                    style={{ fontFamily: 'Syne, sans-serif' }}
                  >
                    {title}
                  </h3>
                  <span
                    className="text-xs font-semibold shrink-0 px-2.5 py-1 rounded-full"
                    style={{ background: `${color}15`, color, border: `1px solid ${color}25` }}
                  >
                    {stat}
                  </span>
                </div>
                <p
                  className="text-white/50 text-sm leading-relaxed"
                  style={{ fontFamily: 'DM Sans, sans-serif' }}
                >
                  {body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
