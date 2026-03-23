import { motion } from 'framer-motion'
import { GridPattern } from '@/components/ui/grid-pattern'

type Testimonial = {
  name: string
  role: string
  company: string
  quote: string
  stars: number
}

const testimonials: Testimonial[] = [
  {
    quote: 'Jaebae built our website and ran our ads for 60 days. Our leads tripled. Best investment we made this year.',
    name: 'Marcus T.',
    role: 'Owner',
    company: 'MT Plumbing Co.',
    stars: 5,
  },
  {
    quote: 'The website looks incredible and the Facebook ads brought in clients we never would have reached on our own.',
    name: 'Destiny R.',
    role: 'Owner',
    company: 'Radiance Beauty Studio',
    stars: 5,
  },
  {
    quote: 'Within the first month our phone was ringing constantly. The video creatives he shot for our ads were top quality.',
    name: 'Carlos M.',
    role: 'Owner',
    company: 'MC Auto Detail',
    stars: 5,
  },
  {
    quote: 'We had zero online presence before. Now we rank locally and our Meta ads are consistently bringing in new customers.',
    name: 'Tanya W.',
    role: 'Owner',
    company: 'Glow Aesthetics',
    stars: 5,
  },
  {
    quote: 'Honest, fast, and results-driven. Jaebae knows exactly what local businesses need to compete online.',
    name: 'Devon K.',
    role: 'Owner',
    company: 'DK Landscaping',
    stars: 5,
  },
  {
    quote: 'Our cost-per-lead dropped by 40% after he took over our ad account. The ROI speaks for itself.',
    name: 'Priya S.',
    role: 'Owner',
    company: 'Serene Spa & Wellness',
    stars: 5,
  },
]

function GoogleVerified() {
  return (
    <div className="flex items-center gap-1.5">
      {/* Google G icon */}
      <svg width="14" height="14" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
      </svg>
      <span style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.45)', letterSpacing: '0.08em', fontFamily: 'sans-serif' }}>
        Google Verified
      </span>
    </div>
  )
}

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="11" height="11" viewBox="0 0 24 24" fill="#F1B497">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  )
}

export function TestimonialsSection() {
  return (
    <div className="relative w-full h-full overflow-y-auto px-8 py-12">
      <div className="mb-8">
        <p className="text-[#F1B497] text-[0.65rem] tracking-[0.18em] uppercase font-sans mb-3">Client Reviews</p>
        <h2 className="font-serif font-light text-white" style={{ fontSize: 'clamp(2rem, 3.5vw, 3.5rem)', lineHeight: 1 }}>
          Real results.<br />Real clients.
        </h2>
      </div>
      <div className="grid grid-cols-1 gap-3">
        {testimonials.map(({ name, role, company, quote, stars }, index) => (
          <motion.div
            key={index}
            initial={{ filter: 'blur(4px)', translateY: -8, opacity: 0 }}
            whileInView={{ filter: 'blur(0px)', translateY: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 * index, duration: 0.7 }}
            className="relative overflow-hidden p-4 flex flex-col gap-3"
            style={{ border: '1px dashed rgba(255,255,255,0.12)' }}
          >
            <div className="pointer-events-none absolute top-0 left-1/2 -mt-2 -ml-20 h-full w-full" style={{ maskImage: 'linear-gradient(white, transparent)' }}>
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(255,255,255,0.03), rgba(255,255,255,0.01))' }}>
                <GridPattern width={25} height={25} x={-12} y={4} strokeDasharray="3" className="absolute inset-0 h-full w-full mix-blend-overlay" style={{ stroke: 'rgba(255,255,255,0.15)' }} />
              </div>
            </div>
            <div className="flex items-center justify-between">
              <Stars count={stars} />
              <GoogleVerified />
            </div>
            <blockquote>
              <p className="text-[#e0e0e0]/70 text-xs font-light leading-relaxed font-sans">"{quote}"</p>
            </blockquote>
            <div>
              <p className="text-white font-sans font-medium text-xs">{name}</p>
              <span className="text-[#8b8986] text-[10px] font-light tracking-tight font-sans">{role} · {company}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
