'use client'
import { useState, useEffect, useRef } from 'react'
import { ChevronDown, CheckCircle2, PlayCircle, Lock } from 'lucide-react'

const MODULES = [
  {
    number: '01',
    title: 'TikTok Ads Basics',
    duration: '3 lessons',
    lessons: [
      'Why TikTok Ads Are Dominating in 2025',
      'Understanding the TikTok Ecosystem',
      'How TikTok Ad Formats Work',
    ],
    preview: true,
  },
  {
    number: '02',
    title: 'TikTok Ads Manager Setup',
    duration: '4 lessons',
    lessons: [
      'Creating Your TikTok Ads Manager Account',
      'Business Center vs Personal Account',
      'Billing & Payment Setup in Nigeria',
      'Understanding the Dashboard',
    ],
    preview: false,
  },
  {
    number: '03',
    title: 'Audience Targeting',
    duration: '5 lessons',
    lessons: [
      'Interest & Behaviour Targeting Deep Dive',
      'Custom Audiences: Upload Lists & Website Visitors',
      'Lookalike Audiences Strategy',
      'Location & Demographics Setup',
      'Testing Audiences the Right Way',
    ],
    preview: false,
  },
  {
    number: '04',
    title: 'Ad Creative Strategy',
    duration: '5 lessons',
    lessons: [
      'What Makes a TikTok Ad Convert',
      'Hook Formulas That Stop the Scroll',
      'UGC vs Branded Content — When to Use What',
      'Scripting High-Performing TikTok Ads',
      'Creative Testing Framework',
    ],
    preview: false,
  },
  {
    number: '05',
    title: 'TikTok Pixel Setup',
    duration: '3 lessons',
    lessons: [
      'Installing the TikTok Pixel on Your Website',
      'Tracking Events & Conversions',
      'Testing Your Pixel Is Working',
    ],
    preview: false,
  },
  {
    number: '06',
    title: 'Conversion Campaigns',
    duration: '4 lessons',
    lessons: [
      'Setting Up Conversion Campaign Structure',
      'Budget Strategy: CBO vs ABO',
      'Bid Strategy — What to Use and When',
      'Launching Your First Conversion Campaign',
    ],
    preview: false,
  },
  {
    number: '07',
    title: 'Scaling Winning Ads',
    duration: '4 lessons',
    lessons: [
      'How to Read Your Metrics & Know When to Scale',
      'Vertical Scaling: Increasing Budget the Right Way',
      'Horizontal Scaling: Duplicate to New Audiences',
      'Maintaining ROAS While Scaling',
    ],
    preview: false,
  },
  {
    number: '08',
    title: 'Client Acquisition Strategy',
    duration: '5 lessons',
    lessons: [
      'How to Position Yourself as a TikTok Ads Expert',
      'Finding Clients on Instagram, WhatsApp & LinkedIn',
      'Crafting Your Offer & Pricing Your Services',
      'Pitching & Closing Clients',
      'Delivering Results & Getting Referrals',
    ],
    preview: false,
  },
  {
    number: '09',
    title: 'Real Campaign Walkthroughs',
    duration: '4 lessons',
    lessons: [
      'Live E-Commerce Campaign Walkthrough',
      'Local Business TikTok Ads Walkthrough',
      'Lead Generation Campaign From Scratch',
      'Reviewing Real Results & Optimizing',
    ],
    preview: false,
  },
]

function ModuleItem({ mod, index }) {
  const [open, setOpen] = useState(index === 0)

  return (
    <div
      className="border border-white/7 rounded-2xl overflow-hidden transition-all duration-300"
      style={{ background: open ? 'rgba(254,44,85,0.04)' : 'rgba(255,255,255,0.02)' }}
    >
      <button
        className="w-full flex items-center gap-4 p-5 sm:p-6 text-left group"
        onClick={() => setOpen(!open)}
      >
        <span
          className="text-2xl font-bold shrink-0 opacity-20"
          style={{ fontFamily: 'Syne, sans-serif', color: '#fe2c55' }}
        >
          {mod.number}
        </span>
        <div className="flex-1 min-w-0">
          <h3
            className="text-white font-semibold text-base sm:text-lg"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            {mod.title}
          </h3>
          <span className="text-white/40 text-xs mt-0.5 block" style={{ fontFamily: 'DM Sans, sans-serif' }}>
            {mod.duration}
            {mod.preview && (
              <span className="ml-2 text-[#fe2c55] font-semibold">• Free Preview</span>
            )}
          </span>
        </div>
        <ChevronDown
          className={`w-5 h-5 text-white/40 shrink-0 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div className="px-5 sm:px-6 pb-5 pt-0 border-t border-white/5">
          <ul className="mt-4 space-y-3">
            {mod.lessons.map((lesson, i) => (
              <li key={i} className="flex items-start gap-3">
                {mod.preview && i === 0 ? (
                  <PlayCircle className="w-4 h-4 text-[#fe2c55] mt-0.5 shrink-0" />
                ) : (
                  <Lock className="w-4 h-4 text-white/20 mt-0.5 shrink-0" />
                )}
                <span
                  className="text-white/60 text-sm leading-snug"
                  style={{ fontFamily: 'DM Sans, sans-serif' }}
                >
                  {lesson}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export default function Curriculum() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const header = entry.target.querySelector('.curr-header')
            if (header) {
              header.style.opacity = '1'
              header.style.transform = 'translateY(0)'
            }
          }
        })
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="curriculum" ref={sectionRef} className="py-24 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div
          className="curr-header text-center mb-14"
          style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.7s ease' }}
        >
          <span
            className="text-[#fe2c55] text-sm font-semibold tracking-widest uppercase"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Course Curriculum
          </span>
          <h2
            className="mt-3 text-white text-3xl sm:text-4xl md:text-5xl font-bold leading-tight"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            What You Will Learn
          </h2>
          <p
            className="mt-4 text-white/50 text-base leading-relaxed"
            style={{ fontFamily: 'DM Sans, sans-serif' }}
          >
            9 comprehensive modules covering everything from setup to scaling and client acquisition.
          </p>

          {/* Summary badges */}
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            {['9 Modules', '37 Lessons', 'Lifetime Access', 'Beginner to Advanced'].map((item) => (
              <span
                key={item}
                className="text-xs text-white/60 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full"
                style={{ fontFamily: 'DM Sans, sans-serif' }}
              >
                <CheckCircle2 className="w-3 h-3 text-[#fe2c55] inline mr-1 -mt-0.5" />
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Modules */}
        <div className="flex flex-col gap-3">
          {MODULES.map((mod, i) => (
            <ModuleItem key={mod.number} mod={mod} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
