'use client'
import { useEffect, useRef } from 'react'
import { Quote, Star } from 'lucide-react'

const TESTIMONIALS = [
  {
    name: 'Chisom Okafor',
    role: 'Online Store Owner, Lagos',
    avatar: 'CO',
    color: '#fe2c55',
    rating: 5,
    text: 'I got my first client after taking this course. Within 2 weeks I had already made back my investment 10x. The targeting module alone is worth the full price.',
    result: '₦180,000 made in first month',
  },
  {
    name: 'Tunde Adeyemi',
    role: 'Digital Marketer, Abuja',
    avatar: 'TA',
    color: '#4d96ff',
    rating: 5,
    text: 'This course helped me scale my business to new heights. I now run TikTok ads for 3 clients and charge ₦80,000 per month per client. Best investment I\'ve made.',
    result: '3 clients in 30 days',
  },
  {
    name: 'Blessing Nwosu',
    role: 'Fashion Brand Owner, Enugu',
    avatar: 'BN',
    color: '#6bcb77',
    rating: 5,
    text: 'Before this course I was wasting money on ads. Now I know exactly how to target, what creatives work, and how to scale. My ROAS went from 1.2x to 4.8x.',
    result: 'ROAS improved by 4x',
  },
  {
    name: 'Seun Falade',
    role: 'Freelancer, Ibadan',
    avatar: 'SF',
    color: '#ffd93d',
    rating: 5,
    text: 'The client acquisition module is gold. I landed my first TikTok Ads client using the exact pitch script from the course. Super clear and actionable content.',
    result: 'First client: ₦60,000/month',
  },
  {
    name: 'Amaka Eze',
    role: 'Business Coach, Port Harcourt',
    avatar: 'AE',
    color: '#c77dff',
    rating: 5,
    text: 'Even as a complete beginner with no tech background, I followed along easily. The step-by-step walkthroughs made everything simple. I launched my first campaign within days!',
    result: 'Campaign running in 3 days',
  },
  {
    name: 'Emeka Obi',
    role: 'E-Commerce Entrepreneur, Lagos',
    avatar: 'EO',
    color: '#ff8c42',
    rating: 5,
    text: 'I was spending ₦50k on Facebook ads with poor results. After this course, I switched to TikTok and now get 3x better results for half the budget. Game changer.',
    result: '3x ROI vs Facebook ads',
  },
]

function StarRow({ count = 5 }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="w-3.5 h-3.5 fill-[#ffd93d] text-[#ffd93d]" />
      ))}
    </div>
  )
}

export default function Testimonials() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.testi-card')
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
    <section id="testimonials" ref={sectionRef} className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span
            className="text-[#fe2c55] text-sm font-semibold tracking-widest uppercase"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Student Results
          </span>
          <h2
            className="mt-3 text-white text-3xl sm:text-4xl md:text-5xl font-bold"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Real People, Real Results
          </h2>
          <p
            className="mt-4 text-white/50 text-base max-w-lg mx-auto"
            style={{ fontFamily: 'DM Sans, sans-serif' }}
          >
            Over 500 students have taken this course. Here's what some of them have to say.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {TESTIMONIALS.map(({ name, role, avatar, color, text, result }) => (
            <div
              key={name}
              className="testi-card glass-card rounded-2xl p-6 flex flex-col gap-4 hover:border-white/10 transition-all duration-300 group"
              style={{
                opacity: 0,
                transform: 'translateY(30px)',
                transition: 'opacity 0.6s ease, transform 0.6s ease',
              }}
            >
              {/* Quote icon */}
              <Quote className="w-6 h-6 opacity-20 text-white" />

              {/* Text */}
              <p
                className="text-white/70 text-sm leading-relaxed flex-1"
                style={{ fontFamily: 'DM Sans, sans-serif' }}
              >
                "{text}"
              </p>

              {/* Result badge */}
              <div
                className="text-xs font-semibold px-3 py-1.5 rounded-full w-fit"
                style={{
                  background: `${color}18`,
                  color: color,
                  border: `1px solid ${color}30`,
                  fontFamily: 'Syne, sans-serif',
                }}
              >
                📈 {result}
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 pt-2 border-t border-white/5">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
                  style={{ background: `${color}25`, border: `2px solid ${color}40` }}
                >
                  {avatar}
                </div>
                <div>
                  <div
                    className="text-white text-sm font-semibold"
                    style={{ fontFamily: 'Syne, sans-serif' }}
                  >
                    {name}
                  </div>
                  <div
                    className="text-white/40 text-xs"
                    style={{ fontFamily: 'DM Sans, sans-serif' }}
                  >
                    {role}
                  </div>
                </div>
                <div className="ml-auto">
                  <StarRow />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
