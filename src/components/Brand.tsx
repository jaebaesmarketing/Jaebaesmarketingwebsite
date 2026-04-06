// ── Jaebaes Marketing — Brand Components ─────────────────────────────────────

// A: Wordmark — italic heavy JAEBAES + MARKETING
export function Wordmark({ width = 280, light = true }: { width?: number; light?: boolean }) {
  const color = light ? 'white' : '#080808'
  const subColor = light ? 'rgba(255,255,255,0.45)' : 'rgba(0,0,0,0.4)'
  const h = Math.round(width * 0.19)
  const fontSize = Math.round(width * 0.162)
  const subSize = Math.round(width * 0.026)
  return (
    <svg width={width} height={h + 10} viewBox={`0 0 ${width} ${h + 10}`}>
      <text
        x="0" y={h}
        fontFamily="'Helvetica Neue', Helvetica, Arial, sans-serif"
        fontWeight="900"
        fontSize={fontSize}
        fill={color}
        fontStyle="italic"
        letterSpacing="-1"
      >JAEBAES</text>
      <text
        x={width} y={h + 9}
        textAnchor="end"
        fontFamily="'Helvetica Neue', Helvetica, Arial, sans-serif"
        fontWeight="700"
        fontSize={subSize}
        fill={subColor}
        letterSpacing="4"
      >MARKETING</text>
    </svg>
  )
}

// B: Icon — ጄ in white circle
export function IconMark({ size = 48, dark = false }: { size?: number; dark?: boolean }) {
  const bg = dark ? '#080808' : 'white'
  const fg = dark ? 'white' : '#080808'
  const stroke = dark ? 'rgba(255,255,255,0.15)' : 'none'
  return (
    <svg width={size} height={size} viewBox="0 0 180 180">
      <circle cx="90" cy="90" r="87" fill={bg} stroke={stroke} strokeWidth="4"/>
      <text
        x="90" y="130"
        textAnchor="middle"
        fontFamily="serif"
        fontSize="124"
        fontWeight="bold"
        fill={fg}
      >ጄ</text>
    </svg>
  )
}

// C: Amharic texture circle with [JM]
export function TextureMark({ size = 160 }: { size?: number }) {
  const clipId = `texture-clip-${size}`
  return (
    <svg width={size} height={size} viewBox="0 0 220 220">
      <defs>
        <clipPath id={clipId}>
          <circle cx="110" cy="110" r="107"/>
        </clipPath>
      </defs>
      <circle cx="110" cy="110" r="107" fill="#080808"/>
      <circle cx="110" cy="110" r="107" fill="none" stroke="white" strokeWidth="3"/>
      <g clipPath={`url(#${clipId})`} opacity="0.11">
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
      <text
        x="110" y="126"
        textAnchor="middle"
        fontFamily="'Helvetica Neue', Helvetica, Arial, sans-serif"
        fontWeight="900"
        fontSize="58"
        fill="white"
        letterSpacing="-2"
      >[JM]</text>
      <rect x="44" y="136" width="132" height="3" fill="white" opacity="0.5"/>
    </svg>
  )
}
