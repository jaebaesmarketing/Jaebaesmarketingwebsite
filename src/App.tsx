import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import HalideLanding from './components/HalideLanding'
import { IconMark, Wordmark, TextureMark } from './components/Brand'
import { SplineSection } from './components/SplineSection'

// ── Nav ──────────────────────────────────────────────────────────────────────
function Nav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-[200] flex justify-between items-center px-12 py-6">
      <a href="#" className="flex items-center gap-3">
        <IconMark size={32} dark={false} />
        <Wordmark width={160} light={true} />
      </a>
      <ul className="flex items-center gap-10 list-none">
        <li>
          <a href="#services" className="text-xs tracking-widest uppercase font-sans text-white/70 hover:text-white transition-colors duration-300 flex items-center gap-2">
            Services
            <span className="w-1.5 h-1.5 rounded-full border border-white/50" />
          </a>
        </li>
        <li>
          <a href="#apply" className="text-xs tracking-widest uppercase font-sans border border-white/40 text-white hover:border-white rounded-full px-4 py-1.5 transition-colors duration-300">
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
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-15%' })
  return (
    <motion.section
      ref={ref}
      id="services"
      className="bg-[#141414] px-20 py-28"
      style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
    >
      <p className="text-[0.65rem] tracking-[0.18em] uppercase text-white/25 mb-4 font-sans">Services</p>
      <h2 className="font-sans font-black italic text-white mb-16" style={{ fontSize: 'clamp(2.5rem, 5vw, 5rem)', lineHeight: 1 }}>
        What we bring<br />to the table.
      </h2>
      <div className="grid grid-cols-2" style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        {services.map((s, i) => (
          <div
            key={s.num}
            className="py-10 grid gap-8"
            style={{
              gridTemplateColumns: 'auto 1fr',
              borderBottom: '1px solid rgba(255,255,255,0.08)',
              borderRight: i % 2 === 0 ? '1px solid rgba(255,255,255,0.08)' : 'none',
              paddingRight: i % 2 === 0 ? '4rem' : '0',
              paddingLeft: i % 2 !== 0 ? '4rem' : '0',
            }}
          >
            <span className="text-white/20 text-xs tracking-widest pt-1 font-sans">{s.num}</span>
            <div>
              <h3 className="font-sans font-bold text-white mb-3" style={{ fontSize: '1.5rem' }}>{s.title}</h3>
              <p className="text-white/40 text-sm leading-relaxed font-sans">{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </motion.section>
  )
}

// ── Apply ─────────────────────────────────────────────────────────────────────
function ApplySection() {
  return (
    <section id="apply" className="bg-[#141414] px-20 py-24" style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}>
      <p className="text-[0.65rem] tracking-[0.18em] uppercase text-white/25 mb-4 font-sans">Book a Call</p>
      <h2 className="font-sans font-black italic text-white mb-12" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', lineHeight: 1 }}>
        Let's talk.
      </h2>
      <div
        className="rounded-sm overflow-hidden mx-auto"
        style={{ border: '1px solid rgba(255,255,255,0.08)', maxWidth: '900px' }}
      >
        <iframe
          src="https://calendly.com/jaebaesmarketing?hide_gdpr_banner=1&background_color=141414&text_color=ffffff&primary_color=e11d48"
          style={{ border: 0, width: '100%', height: 700, display: 'block' }}
          title="Book a call with Jaebae"
        />
      </div>
      <p className="text-center text-white/20 font-sans text-[0.58rem] tracking-widest uppercase mt-6">
        15 min — no commitment
      </p>
    </section>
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
    <footer className="bg-[#0d0d0d] border-t border-white/[0.07] px-20 py-8 flex justify-between items-center">
      <TextureMark size={56} />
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
            className="text-white/40 hover:text-[#e11d48] transition-colors"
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
