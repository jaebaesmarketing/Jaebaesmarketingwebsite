// Final brand assets showcase
export function LogoShowcase() {
  return (
    <div style={{ background: '#080808', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '100px', padding: '80px 60px' }}>

      <p style={{ color: 'rgba(255,255,255,0.15)', fontFamily: 'sans-serif', fontSize: '9px', letterSpacing: '0.3em', textTransform: 'uppercase' }}>Jaebaes Marketing — Brand Assets</p>

      {/* ── 1. Wordmark — no red line ── */}
      <div style={{ textAlign: 'center' }}>
        <p style={{ color: 'rgba(255,255,255,0.15)', fontFamily: 'sans-serif', fontSize: '9px', letterSpacing: '0.2em', marginBottom: '24px', textTransform: 'uppercase' }}>01 — Wordmark</p>
        <svg width="420" height="80" viewBox="0 0 420 80">
          <text
            x="0" y="68"
            fontFamily="'Helvetica Neue', Helvetica, Arial, sans-serif"
            fontWeight="900"
            fontSize="68"
            fill="white"
            fontStyle="italic"
            letterSpacing="-2"
          >JAEBAES</text>
          <text
            x="412" y="80"
            textAnchor="end"
            fontFamily="'Helvetica Neue', Helvetica, Arial, sans-serif"
            fontWeight="700"
            fontSize="11"
            fill="rgba(255,255,255,0.5)"
            letterSpacing="6"
          >MARKETING</text>
        </svg>
      </div>

      <div style={{ width: '500px', height: '1px', background: 'rgba(255,255,255,0.06)' }}/>

      {/* ── 2. Icon — B3: Circle, white bg, black ጄ ── */}
      <div style={{ textAlign: 'center' }}>
        <p style={{ color: 'rgba(255,255,255,0.15)', fontFamily: 'sans-serif', fontSize: '9px', letterSpacing: '0.2em', marginBottom: '24px', textTransform: 'uppercase' }}>02 — Icon Mark</p>
        <svg width="180" height="180" viewBox="0 0 180 180">
          <circle cx="90" cy="90" r="87" fill="white" stroke="#080808" strokeWidth="0"/>
          <text
            x="90" y="130"
            textAnchor="middle"
            fontFamily="serif"
            fontSize="124"
            fontWeight="bold"
            fill="#080808"
          >ጄ</text>
        </svg>
      </div>

      <div style={{ width: '500px', height: '1px', background: 'rgba(255,255,255,0.06)' }}/>

      {/* ── 3. C — Amharic texture circle with [JM] code style center ── */}
      <div style={{ textAlign: 'center' }}>
        <p style={{ color: 'rgba(255,255,255,0.15)', fontFamily: 'sans-serif', fontSize: '9px', letterSpacing: '0.2em', marginBottom: '24px', textTransform: 'uppercase' }}>03 — Amharic Texture Mark</p>
        <svg width="220" height="220" viewBox="0 0 220 220">
          <defs>
            <clipPath id="circle-clip-final">
              <circle cx="110" cy="110" r="107"/>
            </clipPath>
          </defs>
          {/* Black circle */}
          <circle cx="110" cy="110" r="107" fill="#080808"/>
          <circle cx="110" cy="110" r="107" fill="none" stroke="white" strokeWidth="3"/>
          {/* Amharic texture */}
          <g clipPath="url(#circle-clip-final)" opacity="0.11">
            {[0,1,2,3,4,5,6,7,8,9,10].map(row => (
              <text key={row} x="2" y={18 + row * 22} fontFamily="serif" fontSize="14" fill="white" letterSpacing="1">
                {row % 3 === 0
                  ? 'እግዚአብሔር ይምስገን • እግዚአብሔር ይምስገን •'
                  : row % 3 === 1
                  ? 'እግዚአብሔርን ውደድ • እግዚአብሔርን ውደድ •'
                  : 'ጎረቤትህን ውደድ • ጎረቤትህን ውደድ • ጎረቤትህን •'}
              </text>
            ))}
          </g>
          {/* [JM] — code style, monospace */}
          <text
            x="110" y="126"
            textAnchor="middle"
            fontFamily="'Helvetica Neue', Helvetica, Arial, sans-serif"
            fontWeight="900"
            fontSize="58"
            fill="white"
            letterSpacing="-2"
          >[JM]</text>
          {/* Thin white underline */}
          <rect x="44" y="136" width="132" height="3" fill="white" opacity="0.6"/>
        </svg>
      </div>

      {/* ── All 3 together — small preview ── */}
      <div style={{ textAlign: 'center' }}>
        <p style={{ color: 'rgba(255,255,255,0.15)', fontFamily: 'sans-serif', fontSize: '9px', letterSpacing: '0.2em', marginBottom: '32px', textTransform: 'uppercase' }}>Full brand — all 3 together</p>
        <div style={{ display: 'flex', alignItems: 'center', gap: '32px', justifyContent: 'center', flexWrap: 'wrap' }}>
          {/* Small icon B3 */}
          <svg width="60" height="60" viewBox="0 0 180 180">
            <circle cx="90" cy="90" r="87" fill="white"/>
            <text x="90" y="130" textAnchor="middle" fontFamily="serif" fontSize="124" fontWeight="bold" fill="#080808">ጄ</text>
          </svg>
          {/* Wordmark small */}
          <svg width="220" height="42" viewBox="0 0 420 80">
            <text x="0" y="68" fontFamily="'Helvetica Neue', Helvetica, Arial, sans-serif" fontWeight="900" fontSize="68" fill="white" fontStyle="italic" letterSpacing="-2">JAEBAES</text>
            <text x="412" y="80" textAnchor="end" fontFamily="'Helvetica Neue', Helvetica, Arial, sans-serif" fontWeight="700" fontSize="11" fill="rgba(255,255,255,0.5)" letterSpacing="6">MARKETING</text>
          </svg>
          {/* Small texture mark */}
          <svg width="60" height="60" viewBox="0 0 220 220">
            <defs>
              <clipPath id="sm-clip">
                <circle cx="110" cy="110" r="107"/>
              </clipPath>
            </defs>
            <circle cx="110" cy="110" r="107" fill="#080808"/>
            <circle cx="110" cy="110" r="107" fill="none" stroke="white" strokeWidth="5"/>
            <g clipPath="url(#sm-clip)" opacity="0.11">
              {[0,1,2,3,4,5,6,7,8,9,10].map(row => (
                <text key={row} x="2" y={18 + row * 22} fontFamily="serif" fontSize="14" fill="white" letterSpacing="1">
                  {row % 3 === 0 ? 'እግዚአብሔር ይምስገን •' : row % 3 === 1 ? 'እግዚአብሔርን ውደድ •' : 'ጎረቤትህን ውደድ •'}
                </text>
              ))}
            </g>
            <text x="110" y="126" textAnchor="middle" fontFamily="'Helvetica Neue', Helvetica, Arial, sans-serif" fontWeight="900" fontSize="58" fill="white" letterSpacing="-2">[JM]</text>
            <rect x="44" y="136" width="132" height="3" fill="white" opacity="0.6"/>
          </svg>
        </div>
      </div>

      <p style={{ color: 'rgba(255,255,255,0.08)', fontFamily: 'sans-serif', fontSize: '9px', letterSpacing: '0.2em' }}>Tell Ronin any final tweaks — then we build it into the site</p>
    </div>
  )
}
