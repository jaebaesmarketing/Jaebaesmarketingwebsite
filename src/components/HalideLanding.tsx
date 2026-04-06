import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function HalideLanding() {
  const [mounted, setMounted] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const bgX = useSpring(rawX, { stiffness: 30, damping: 18 })
  const bgY = useSpring(rawY, { stiffness: 30, damping: 18 })
  const fgX = useSpring(rawX, { stiffness: 80, damping: 22 })
  const fgY = useSpring(rawY, { stiffness: 80, damping: 22 })

  useEffect(() => {
    setMounted(true)
    setIsMobile(window.innerWidth < 768)

    const handleMove = (e: MouseEvent) => {
      if (window.innerWidth < 768) return
      const cx = window.innerWidth / 2
      const cy = window.innerHeight / 2
      rawX.set(((e.clientX - cx) / cx) * 24)
      rawY.set(((e.clientY - cy) / cy) * 14)
    }
    window.addEventListener('mousemove', handleMove)
    return () => window.removeEventListener('mousemove', handleMove)
  }, [])

  return (
    <>
      <section
        className="relative w-full overflow-hidden flex flex-col items-center justify-center"
        style={{ minHeight: '100svh', background: '#111111' }}
      >
        {/* Grain */}
        <div
          className="absolute inset-0 pointer-events-none z-10 opacity-[0.045]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            backgroundSize: '128px',
          }}
        />

        {/* BG — ጄ circle */}
        {mounted && (
          <motion.div
            className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
            style={isMobile ? {} : { translateX: bgX, translateY: bgY }}
          >
            <svg
              viewBox="0 0 180 180"
              className="w-[85vw] h-[85vw] md:w-[720px] md:h-[720px]"
            >
              <circle cx="90" cy="90" r="87" fill="rgba(255,255,255,0.03)" />
              <circle cx="90" cy="90" r="87" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5" />
              <text
                x="90" y="130"
                textAnchor="middle"
                fontFamily="serif"
                fontSize="124"
                fontWeight="bold"
                fill="rgba(255,255,255,0.13)"
              >ጄ</text>
            </svg>
          </motion.div>
        )}

        {/* Foreground — centered text + CTA */}
        <motion.div
          className="relative z-20 flex flex-col items-center text-center px-6 w-full max-w-5xl"
          style={mounted && !isMobile ? { translateX: fgX, translateY: fgY } : {}}
        >
          <motion.p
            className="text-white/30 font-sans text-[0.58rem] tracking-[0.3em] uppercase mb-6 md:mb-10"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Brand Scaling Agency — Oceanside, CA
          </motion.p>

          <motion.h1
            className="font-sans font-black italic"
            style={{
              fontSize: 'clamp(2.4rem, 10vw, 3.2rem)',
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
              color: 'rgba(255,255,255,0.55)'
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          >
            Grow your business.
          </motion.h1>

          <motion.p
            className="mt-5 md:mt-6 text-white/35 font-sans text-sm md:text-base leading-relaxed max-w-xs md:max-w-md"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            Custom websites and targeted ads for local businesses in San Diego.
          </motion.p>

          <motion.div
            className="mt-10 md:mt-12 flex flex-col items-center gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.button
              onClick={() => window.open('https://calendar.app.google/H3dCJBfMqTZpj8YcA', '_blank')}
              className="relative group overflow-hidden font-sans font-black text-[0.75rem] tracking-[0.25em] uppercase rounded-full"
              style={{
                background: 'white',
                color: '#111111',
                padding: '18px 48px',
                minWidth: '220px',
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
            >
              <span
                className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: '#e11d48' }}
              />
              <span className="relative z-10 group-hover:text-white transition-colors duration-300">
                Book a Free Call →
              </span>
            </motion.button>
            <p className="text-white/25 font-sans text-[0.58rem] tracking-widest uppercase">
              20 min — no commitment
            </p>
          </motion.div>
        </motion.div>

        {/* Scroll indicator — hide on mobile to save space */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex-col items-center gap-2 hidden md:flex"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <motion.div
            className="w-px bg-white/20"
            style={{ height: 44 }}
            animate={{ scaleY: [0.2, 1, 0.2], opacity: [0.1, 0.35, 0.1] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <span className="text-white/15 font-sans text-[0.5rem] tracking-[0.35em] uppercase mt-1">Scroll</span>
        </motion.div>
      </section>
    </>
  )
}
