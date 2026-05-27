'use client'
import { useEffect, useRef } from 'react'
import { Target, Palette, TrendingUp, Users, BookOpen, Zap } from 'lucide-react'

const BENEFITS = [
  {
    icon: BookOpen,
    title: 'Run TikTok Ads From Scratch',
    desc: 'Start from zero. We walk you through every step of setting up and launching your first TikTok ad campaign.',
    color: '#fe2c55',
  },
  {
    icon: Target,
    title: 'Target The Right Audience',
    desc: 'Learn how to find and reach your ideal customers using TikTok\'s powerful targeting tools and features.',
    color: '#ff6b6b',
  },
  {
    icon: Palette,
    title: 'Create Winning Ad Creatives',
    desc: 'Discover what makes TikTok ads convert. Build scroll-stopping creatives that drive clicks and sales.',
    color: '#ffd93d',
  },
  {
    icon: TrendingUp,
    title: 'Scale Profitable Ads',
    desc: 'Know when and how to scale. Learn the exact frameworks for turning ₦5k/day into ₦50k/day profits.',
    color: '#6bcb77',
  },
  {
    icon: Users,
    title: 'Get Clients With TikTok Ads',
    desc: 'Turn this skill into a business. Learn how to land paying clients and charge premium rates for your expertise.',
    color: '#4d96ff',
  },
  {
    icon: Zap,
    title: 'Beginner-Friendly Lessons',
    desc: 'No experience needed. Every lesson is structured for clarity — from setup to your first successful campaign.',
    color: '#c77dff',
  },
]

export default function Benefits() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.benefit-card')
            cards.forEach((card, i) => {
              setTimeout(() => {
                card.style.opacity = '1'
                card.style.transform = 'translateY(0)'
              }, 100 * i)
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
    <section id="benefits" ref={sectionRef} className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <span
            className="text-[#fe2c55] text-sm font-semibold tracking-widest uppercase"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Why This Course
          </span>
          <h2
            className="mt-3 text-white text-3xl sm:text-4xl md:text-5xl font-bold leading-tight"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Everything You Need To
            <br />
            <span
              style={{
                background: 'linear-gradient(135deg, #fe2c55, #ffd93d)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Win With TikTok Ads
            </span>
          </h2>
          <p
            className="mt-4 text-white/50 max-w-xl mx-auto text-base leading-relaxed"
            style={{ fontFamily: 'DM Sans, sans-serif' }}
          >
            Practical, structured, and results-focused. This course gives you the exact skills
            and knowledge to run profitable TikTok ad campaigns.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {BENEFITS.map(({ icon: Icon, title, desc, color }) => (
            <div
              key={title}
              className="benefit-card glass-card rounded-2xl p-6 group hover:border-white/15 transition-all duration-300 cursor-default"
              style={{
                opacity: 0,
                transform: 'translateY(30px)',
                transition: 'opacity 0.6s ease, transform 0.6s ease, border-color 0.3s ease, box-shadow 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = `0 0 40px ${color}20, 0 8px 32px rgba(0,0,0,0.4)`
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              {/* Icon */}
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                style={{ background: `${color}15`, border: `1px solid ${color}30` }}
              >
                <Icon className="w-6 h-6" style={{ color }} />
              </div>

              <h3
                className="text-white font-bold text-lg mb-3 group-hover:text-white transition-colors"
                style={{ fontFamily: 'Syne, sans-serif' }}
              >
                {title}
              </h3>
              <p
                className="text-white/50 text-sm leading-relaxed"
                style={{ fontFamily: 'DM Sans, sans-serif' }}
              >
                {desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
