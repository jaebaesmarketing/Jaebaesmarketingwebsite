import React, { useEffect, useRef } from 'react'

const HalideLanding: React.FC = () => {
  const canvasRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const handleMouseMove = (e: MouseEvent) => {
      const x = (window.innerWidth / 2 - e.pageX) / 30
      const y = (window.innerHeight / 2 - e.pageY) / 30
      canvas.style.transform = `rotateX(${55 + y / 2}deg) rotateZ(${-25 + x / 2}deg)`
    }

    canvas.style.opacity = '0'
    canvas.style.transform = 'rotateX(90deg) rotateZ(0deg) scale(0.8)'

    const timeout = setTimeout(() => {
      canvas.style.transition = 'all 2.5s cubic-bezier(0.16, 1, 0.3, 1)'
      canvas.style.opacity = '1'
      canvas.style.transform = 'rotateX(55deg) rotateZ(-25deg) scale(1)'
    }, 300)

    window.addEventListener('mousemove', handleMouseMove)
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      clearTimeout(timeout)
    }
  }, [])

  return (
    <>
      <style>{`
        :root {
          --bg: #0a0a0a;
          --silver: #e0e0e0;
          --accent: #F1B497;
          --grain-opacity: 0.12;
        }
        .halide-body {
          background-color: var(--bg);
          color: var(--silver);
          font-family: 'Syncopate', sans-serif;
          overflow: hidden;
          height: 100vh;
          width: 100vw;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }
        .halide-grain {
          position: absolute;
          top: 0; left: 0; width: 100%; height: 100%;
          pointer-events: none;
          z-index: 100;
          opacity: var(--grain-opacity);
        }
        .viewport {
          perspective: 2000px;
          width: 100vw; height: 100vh;
          display: flex; align-items: center; justify-content: center;
          overflow: hidden;
          position: absolute;
          inset: 0;
        }
        .canvas-3d {
          position: relative;
          width: 500px; height: 500px;
          transform-style: preserve-3d;
          transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }
        /* Rotating logo platform */
        .logo-platform {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          transform-style: preserve-3d;
        }
        .logo-ring {
          width: 320px;
          height: 320px;
          border: 1px solid rgba(241, 180, 151, 0.3);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          animation: spinY 12s linear infinite;
          transform-style: preserve-3d;
        }
        .logo-ring::before {
          content: '';
          position: absolute;
          inset: 12px;
          border: 1px solid rgba(224, 224, 224, 0.08);
          border-radius: 50%;
        }
        .logo-ring::after {
          content: '';
          position: absolute;
          inset: -30px;
          border: 1px solid rgba(241, 180, 151, 0.08);
          border-radius: 50%;
        }
        .logo-letters {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 2.8rem;
          font-weight: 300;
          color: rgba(224, 224, 224, 0.9);
          letter-spacing: 0.08em;
          line-height: 1;
          text-transform: uppercase;
          white-space: nowrap;
          /* Counter-rotate so text stays readable */
          animation: spinYReverse 12s linear infinite;
          text-shadow: 0 0 60px rgba(241, 180, 151, 0.2);
        }
        /* Orbit dots */
        .orbit-dot {
          position: absolute;
          width: 5px;
          height: 5px;
          background: var(--accent);
          border-radius: 50%;
          animation: orbitDot 12s linear infinite;
        }
        .orbit-dot:nth-child(2) { animation-delay: -6s; }
        @keyframes spinY {
          from { transform: rotateY(0deg); }
          to   { transform: rotateY(360deg); }
        }
        @keyframes spinYReverse {
          from { transform: rotateY(0deg); }
          to   { transform: rotateY(-360deg); }
        }
        @keyframes orbitDot {
          from { transform: rotate(0deg) translateX(160px) rotate(0deg); }
          to   { transform: rotate(360deg) translateX(160px) rotate(-360deg); }
        }
        /* Contour rings in 3D space */
        .contour-ring {
          position: absolute;
          border-radius: 50%;
          border: 1px solid rgba(255,255,255,0.04);
          transform: translateZ(0px);
        }
        .interface-grid {
          position: absolute;
          inset: 0;
          padding: 3rem 3.5rem;
          display: grid;
          grid-template-columns: 1fr 1fr;
          grid-template-rows: auto 1fr auto;
          z-index: 10;
          pointer-events: none;
        }
        .hero-title {
          grid-column: 1 / -1;
          align-self: center;
          font-size: clamp(3rem, 10vw, 9.5rem);
          line-height: 0.85;
          letter-spacing: -0.04em;
          mix-blend-mode: difference;
          color: #fff;
        }
        .cta-button {
          pointer-events: auto;
          background: var(--accent);
          color: #0a0a0a;
          padding: 0.85rem 2rem;
          text-decoration: none;
          font-weight: 700;
          font-size: 0.7rem;
          letter-spacing: 0.12em;
          clip-path: polygon(0 0, 100% 0, 100% 70%, 90% 100%, 0 100%);
          transition: all 0.3s;
          display: inline-block;
        }
        .cta-button:hover { background: #fff; transform: translateY(-5px); }
        .scroll-hint {
          position: absolute;
          bottom: 2rem; left: 50%;
          width: 1px; height: 60px;
          background: linear-gradient(to bottom, rgba(224,224,224,0.6), transparent);
          animation: flow 2s infinite ease-in-out;
          z-index: 20;
        }
        @keyframes flow {
          0%, 100% { transform: scaleY(0); transform-origin: top; }
          50% { transform: scaleY(1); transform-origin: top; }
          51% { transform: scaleY(1); transform-origin: bottom; }
        }
      `}</style>

      <div className="halide-body">
        <svg style={{ position: 'absolute', width: 0, height: 0 }}>
          <filter id="grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
        </svg>
        <div className="halide-grain" style={{ filter: 'url(#grain)' }} />

        <div className="interface-grid">
          <div style={{ fontWeight: 700, fontSize: '0.65rem', letterSpacing: '0.1em' }}>JAEBAESMARKETING</div>
          <div style={{ textAlign: 'right', fontFamily: 'monospace', color: 'var(--accent)', fontSize: '0.65rem', lineHeight: 1.8 }}>
            <div>BRAND SCALING AGENCY</div>
            <div>META ADS / WEB BUILDS</div>
          </div>

          <h1 className="hero-title">SCALE<br />YOUR<br />BRAND.</h1>

          <div style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <div style={{ fontFamily: 'monospace', fontSize: '0.7rem', color: 'rgba(224,224,224,0.5)', lineHeight: 1.8 }}>
              <p>[ EST. 2024 ]</p>
              <p>HIGH-CONVERTING ADS & WEBSITES</p>
            </div>
            <a href="#apply" className="cta-button">APPLY NOW</a>
          </div>
        </div>

        <div className="viewport">
          <div className="canvas-3d" ref={canvasRef}>
            {/* Contour background rings */}
            <div className="contour-ring" style={{ width: 480, height: 480, top: 10, left: 10 }} />
            <div className="contour-ring" style={{ width: 420, height: 420, top: 40, left: 40, borderColor: 'rgba(255,255,255,0.02)' }} />

            {/* Rotating logo */}
            <div className="logo-platform">
              <div className="logo-ring">
                <div className="orbit-dot" />
                <div className="orbit-dot" />
                <span className="logo-letters">Jaebaesmarketing</span>
              </div>
            </div>
          </div>
        </div>

        <div className="scroll-hint" />
      </div>
    </>
  )
}

export default HalideLanding
