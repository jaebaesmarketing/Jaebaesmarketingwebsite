import { useEffect, useState } from 'react'
import HalideLanding from './components/HalideLanding'
import { SplineSection } from './components/SplineSection'
import { TestimonialsSection } from './components/ui/testimonials-section'

// ── Nav ──────────────────────────────────────────────────────────────────────
function Nav() {
  const [onDark, setOnDark] = useState(true)

  useEffect(() => {
    const handleScroll = () => {
      const services = document.getElementById('services')
      if (!services) return
      const rect = services.getBoundingClientRect()
      setOnDark(rect.top > 80)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const textColor = onDark ? 'text-white' : 'text-[#1a1916]'
  const linkColor = onDark ? 'text-white/70 hover:text-white' : 'text-[#8b8986] hover:text-[#1a1916]'
  const pillBorder = onDark ? 'border-white/40 text-white hover:border-white' : 'border-[#1a1916]/40 text-[#1a1916] hover:border-[#1a1916]'

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[200] flex justify-between items-center px-12 py-6 transition-colors duration-500`}>
      <a href="#" className={`font-sans font-medium text-[0.65rem] tracking-widest uppercase transition-colors duration-500 ${textColor}`}>Jaebaesmarketing</a>
      <ul className="flex items-center gap-10 list-none">
        <li>
          <a href="#services" className={`text-xs tracking-widest uppercase font-sans transition-colors duration-300 flex items-center gap-2 ${linkColor}`}>
            Services
            <span className={`w-1.5 h-1.5 rounded-full border transition-colors duration-300 ${onDark ? 'border-white/50' : 'border-[#1a1916]/40'}`} />
          </a>
        </li>
        <li>
          <a href="#apply" className={`text-xs tracking-widest uppercase font-sans border rounded-full px-4 py-1.5 transition-colors duration-300 ${pillBorder}`}>
            Apply Now
          </a>
        </li>
      </ul>
    </nav>
  )
}

// ── Services ─────────────────────────────────────────────────────────────────
const services = [
  { num: '01', title: 'Custom Website Builds', desc: 'Fully customized sites built for your brand. Lead capture forms with instant notifications to your phone or email. Fast, mobile-ready, built to convert.' },
  { num: '02', title: 'Meta Ads Management', desc: 'Facebook and Instagram campaigns built from scratch. Precise targeting, ongoing optimization, and low cost-per-lead. Your pipeline stays full.' },
  { num: '03', title: 'Video Ad Creatives', desc: 'Professional video content shot on a Sony FX3 and edited for paid social. Scroll-stopping creatives designed to drive action, not just views.' },
  { num: '04', title: 'Brand Scaling Strategy', desc: 'A full growth plan combining your online presence, ad spend, and lead flow. Built for local businesses ready to move fast.' },
]

function ServicesSection() {
  return (
    <section id="services" className="bg-[#F0EBE3] px-20 py-28" style={{ borderTop: '1px solid rgba(0,0,0,0.08)' }}>
      <p className="text-[0.65rem] tracking-[0.18em] uppercase text-[#8b8986] mb-4 font-sans">Services</p>
      <h2 className="font-serif font-light text-[#1a1916] mb-16" style={{ fontSize: 'clamp(2.5rem, 5vw, 5rem)', lineHeight: 1 }}>
        What we bring<br />to the table.
      </h2>
      <div className="grid grid-cols-2" style={{ borderTop: '1px solid rgba(0,0,0,0.1)' }}>
        {services.map((s, i) => (
          <div
            key={s.num}
            className="py-10 grid gap-8"
            style={{
              gridTemplateColumns: 'auto 1fr',
              borderBottom: '1px solid rgba(0,0,0,0.1)',
              borderRight: i % 2 === 0 ? '1px solid rgba(0,0,0,0.1)' : 'none',
              paddingRight: i % 2 === 0 ? '4rem' : '0',
              paddingLeft: i % 2 !== 0 ? '4rem' : '0',
            }}
          >
            <span className="text-[#F1B497] text-xs tracking-widest pt-1 font-sans">{s.num}</span>
            <div>
              <h3 className="font-serif font-normal text-[#1a1916] mb-3" style={{ fontSize: '1.8rem' }}>{s.title}</h3>
              <p className="text-[#8b8986] text-sm leading-relaxed font-sans">{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

// ── Apply ─────────────────────────────────────────────────────────────────────
const SERVICE_OPTIONS = [
  { value: 'website', label: 'Custom Website', desc: 'A site built to convert visitors into leads.' },
  { value: 'ads', label: 'Ads Management', desc: 'Meta campaigns that keep your pipeline full.' },
  { value: 'full', label: 'Full Service', desc: 'Website + ads + creatives. The whole package.' },
]

function ApplySection() {
  const [submitted, setSubmitted] = useState(false)
  const [selected, setSelected] = useState('')

  return (
    <section id="apply" className="grid" style={{ gridTemplateColumns: '1fr 1fr', minHeight: '100vh' }}>
      {/* Dark left panel — testimonials */}
      <div className="bg-[#0e0d09] relative overflow-hidden">
        <TestimonialsSection />
      </div>

      {/* Cream right panel */}
      <div className="bg-[#F0EBE3] px-16 py-20 flex flex-col justify-center overflow-y-auto">
        <h2 className="font-serif font-light text-[#1a1916] mb-2" style={{ fontSize: 'clamp(2.5rem, 4vw, 5rem)', lineHeight: 1 }}>
          Get in touch.
        </h2>
        <p className="text-[#8b8986] text-sm mb-10 leading-relaxed font-sans">
          Choose a service, fill out your info, and book a call — I'll confirm within 24 hours.
        </p>

        {submitted ? (
          <div className="py-12">
            <h3 className="font-serif font-light text-[#1a1916] mb-3" style={{ fontSize: '2.5rem' }}>Application received.</h3>
            <p className="text-[#8b8986] text-sm font-sans">Check your email for the calendar invite. Talk soon.</p>
          </div>
        ) : (
          <form className="flex flex-col gap-8" onSubmit={(e) => { e.preventDefault(); setSubmitted(true) }}>

            {/* Service selection */}
            <div>
              <p className="text-[0.65rem] tracking-[0.14em] uppercase text-[#8b8986] font-sans mb-4">Select a Service</p>
              <div className="flex flex-col gap-3">
                {SERVICE_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setSelected(opt.value)}
                    className="text-left border transition-all duration-200 px-5 py-4 rounded-sm"
                    style={{
                      borderColor: selected === opt.value ? '#1a1916' : 'rgba(0,0,0,0.15)',
                      background: selected === opt.value ? '#1a1916' : 'transparent',
                    }}
                  >
                    <span
                      className="block font-sans font-medium text-sm mb-0.5"
                      style={{ color: selected === opt.value ? '#F1B497' : '#1a1916' }}
                    >
                      {opt.label}
                    </span>
                    <span
                      className="block font-sans text-xs"
                      style={{ color: selected === opt.value ? 'rgba(255,255,255,0.5)' : '#8b8986' }}
                    >
                      {opt.desc}
                    </span>
                  </button>
                ))}
              </div>
              {/* Hidden input so form validation can catch it */}
              <input type="hidden" name="service" value={selected} required />
            </div>

            {/* Contact fields */}
            <div className="flex flex-col gap-5">
              <Field label="Full Name" id="name" placeholder="John Smith" />
              <Field label="Email" id="email" type="email" placeholder="john@business.com" />
              <Field label="Phone Number" id="phone" type="tel" placeholder="(555) 000-0000" />
            </div>

            {/* Google Calendar booking */}
            <div>
              <p className="text-[0.65rem] tracking-[0.14em] uppercase text-[#8b8986] font-sans mb-4">Book a Call</p>
              <div
                className="rounded-sm overflow-hidden"
                style={{ border: '1px solid rgba(0,0,0,0.15)' }}
              >
                {/* Replace jaebaesmarketing below with your actual Calendly username.
                    e.g. if your link is calendly.com/jaebae → use "jaebae" */}
                <iframe
                  src="https://calendly.com/jaebaesmarketing?hide_gdpr_banner=1&background_color=F0EBE3&text_color=1a1916&primary_color=F1B497"
                  style={{ border: 0, width: '100%', height: 500 }}
                  title="Book a call with Jaebae"
                />
              </div>
              <p className="text-[0.7rem] text-[#8b8986] font-sans mt-2">
                Pick a time that works for you — 15 min intro call.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <button
                type="submit"
                className="self-start bg-[#F1B497] text-[#1a1916] text-xs tracking-widest uppercase font-sans font-medium px-8 py-3 rounded-full hover:opacity-80 transition-opacity"
              >
                Submit Application
              </button>
              <p className="text-[0.7rem] text-[#8b8986] font-sans">No spam, ever. I personally review every application.</p>
            </div>
          </form>
        )}
      </div>
    </section>
  )
}

function Field({ label, id, type = 'text', placeholder }: { label: string; id: string; type?: string; placeholder: string }) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-[0.65rem] tracking-[0.14em] uppercase text-[#8b8986] font-sans">{label}</label>
      <input
        id={id}
        type={type}
        required
        placeholder={placeholder}
        className="bg-transparent border-0 border-b border-[#1a1916]/20 py-2.5 text-[#1a1916] font-sans text-sm focus:outline-none focus:border-[#1a1916] placeholder-[#1a1916]/25"
      />
    </div>
  )
}


// ── Footer ────────────────────────────────────────────────────────────────────
function TikTokIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.76a4.85 4.85 0 01-1.01-.07z" />
    </svg>
  )
}

function Footer() {
  const socials = [
    { label: 'Instagram', href: 'https://instagram.com/jaebaesmarketing', icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <circle cx="12" cy="12" r="4"/>
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
      </svg>
    )},
    { label: 'TikTok', href: 'https://tiktok.com/@jaebaesmarketing', icon: <TikTokIcon /> },
    { label: 'Facebook', href: 'https://facebook.com/jaebaesmarketing', icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
      </svg>
    )},
  ]

  return (
    <footer className="bg-[#0a0a0a] border-t border-white/[0.06] px-20 py-8 flex justify-between items-center">
      <span className="font-sans font-medium text-xs tracking-widest text-white/60 uppercase">Jaebae's Marketing</span>
      <div className="flex gap-6 items-center">
        {['Services', 'Apply'].map(l => (
          <a key={l} href={`#${l.toLowerCase()}`} className="text-white/40 text-xs tracking-widest uppercase font-sans hover:text-white transition-colors">{l}</a>
        ))}
      </div>
      <div className="flex gap-5 items-center">
        {socials.map((s) => (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={s.label}
            className="text-white/40 hover:text-[#F1B497] transition-colors"
          >
            {s.icon}
          </a>
        ))}
      </div>
    </footer>
  )
}

// ── App ───────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <>
      <Nav />
      <HalideLanding />
      <SplineSection />
      <ServicesSection />
      <ApplySection />
      <Footer />
    </>
  )
}
