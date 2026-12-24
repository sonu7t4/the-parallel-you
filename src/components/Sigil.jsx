const ART = {
  prism: (accent) => (
    <g fill="none" stroke={accent} strokeWidth="1.1">
      <path d="M100 48 152 138H48L100 48Z" />
      <path d="M100 76 132 130H68L100 76Z" opacity="0.5" />
      <path d="M100 48v90" strokeDasharray="2 6" opacity="0.28" />
      <circle cx="100" cy="48" r="2.6" fill={accent} stroke="none" />
      <circle cx="48" cy="138" r="1.9" fill={accent} stroke="none" opacity="0.6" />
      <circle cx="152" cy="138" r="1.9" fill={accent} stroke="none" opacity="0.6" />
    </g>
  ),
  wave: (accent) => (
    <g fill="none" stroke={accent}>
      <path d="M34 100c18-32 36-32 54 0s36 32 54 0" strokeWidth="1.3" opacity="0.95" />
      <path d="M34 100c18 32 36 32 54 0s36-32 54 0" strokeWidth="0.8" opacity="0.4" />
      <path d="M46 78c14-18 28-18 42 0s28 18 42 0" strokeWidth="0.8" opacity="0.55" />
      <path d="M46 122c14 18 28 18 42 0s28-18 42 0" strokeWidth="0.8" opacity="0.3" />
      <circle cx="100" cy="100" r="3" fill={accent} stroke="none" />
      <circle cx="154" cy="100" r="1.7" fill={accent} stroke="none" opacity="0.7" />
    </g>
  ),
  compass: (accent) => (
    <g fill="none" stroke={accent}>
      <path d="M100 48 113 100 100 148 87 100 100 48Z" strokeWidth="1.1" />
      <path d="M100 48 113 100H87L100 48Z" fill={accent} fillOpacity="0.13" stroke="none" />
      <path d="M52 100h96" strokeWidth="0.6" opacity="0.22" strokeDasharray="2 5" />
      <path d="M100 62v-8M100 146v8M54 100h-8M154 100h8" strokeWidth="0.8" opacity="0.5" />
      <circle cx="100" cy="100" r="3" fill={accent} stroke="none" />
    </g>
  ),
  circuit: (accent) => (
    <g fill="none" stroke={accent}>
      <rect x="64" y="64" width="72" height="72" rx="2" strokeWidth="0.8" opacity="0.3" />
      <path d="M100 64v22l20 20v28" strokeWidth="1.2" />
      <path d="M64 100h25l11-11h25" strokeWidth="1" opacity="0.6" />
      <path d="M136 64v20l-14 14" strokeWidth="0.8" opacity="0.35" />
      <circle cx="100" cy="64" r="2.3" fill={accent} stroke="none" />
      <circle cx="100" cy="134" r="2.3" fill={accent} stroke="none" />
      <circle cx="125" cy="89" r="2" fill={accent} stroke="none" opacity="0.7" />
      <circle cx="136" cy="64" r="1.8" fill={accent} stroke="none" opacity="0.5" />
    </g>
  ),
  orbit: (accent) => (
    <g fill="none" stroke={accent}>
      <ellipse cx="100" cy="100" rx="48" ry="20" transform="rotate(-28 100 100)" strokeWidth="1" opacity="0.85" />
      <ellipse cx="100" cy="100" rx="48" ry="20" transform="rotate(34 100 100)" strokeWidth="0.8" opacity="0.45" />
      <ellipse cx="100" cy="100" rx="24" ry="50" transform="rotate(8 100 100)" strokeWidth="0.7" opacity="0.25" />
      <circle cx="100" cy="100" r="3.2" fill={accent} stroke="none" />
      <circle cx="138" cy="77" r="2.4" fill={accent} stroke="none" />
      <circle cx="67" cy="129" r="1.8" fill={accent} stroke="none" opacity="0.55" />
    </g>
  ),
  'double-orbit': (accent) => (
    <g fill="none" stroke={accent}>
      <circle cx="82" cy="100" r="30" strokeWidth="1" opacity="0.9" />
      <circle cx="118" cy="100" r="30" strokeWidth="0.9" opacity="0.55" />
      <circle cx="100" cy="100" r="2.8" fill={accent} stroke="none" />
      <path d="M63 120c10 17 28 25 47 20" strokeWidth="0.7" opacity="0.3" strokeDasharray="2 5" />
      <circle cx="82" cy="70" r="1.8" fill={accent} stroke="none" opacity="0.6" />
      <circle cx="118" cy="130" r="1.8" fill={accent} stroke="none" opacity="0.6" />
    </g>
  ),
  horizon: (accent) => (
    <g fill="none" stroke={accent}>
      <path d="M38 112h124" strokeWidth="1.1" />
      <path d="M56 134h88" strokeWidth="0.7" opacity="0.35" />
      <path d="M68 76h64" strokeWidth="0.7" opacity="0.2" strokeDasharray="2 6" />
      <circle cx="100" cy="88" r="15" strokeWidth="1" />
      <path d="M100 58v9M100 109v9M70 112v5M130 112v5" strokeWidth="0.8" opacity="0.55" />
      <circle cx="100" cy="88" r="2.2" fill={accent} stroke="none" />
    </g>
  ),
  enso: (accent) => (
    <g fill="none" stroke={accent}>
      <path d="M141 66a50 50 0 1 0 13 48" strokeWidth="3.2" strokeLinecap="round" opacity="0.75" />
      <path d="M132 75a40 40 0 1 0 11 39" strokeWidth="0.7" opacity="0.22" strokeLinecap="round" />
      <circle cx="100" cy="100" r="2.6" fill={accent} stroke="none" />
      <path d="M83 123c11 5 23 4 33-3" strokeWidth="0.7" opacity="0.35" strokeLinecap="round" />
    </g>
  ),
}

export default function Sigil({ variant = 'orbit', accent = '#d8cdb4', className = '', spin = true }) {
  const ticks = Array.from({ length: 36 }, (_, index) => {
    const angle = (index * 10 * Math.PI) / 180
    const inner = index % 3 === 0 ? 89 : 92
    return {
      x1: 100 + Math.cos(angle) * inner,
      y1: 100 + Math.sin(angle) * inner,
      x2: 100 + Math.cos(angle) * 96,
      y2: 100 + Math.sin(angle) * 96,
      major: index % 3 === 0,
    }
  })

  const art = ART[variant] ?? ART.orbit

  return (
    <svg
      className={`sigil ${className}`}
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
      style={{ overflow: 'visible' }}
    >
      <circle cx="100" cy="100" r="62" fill={accent} opacity="0.035" />
      <circle cx="100" cy="100" r="96" stroke={accent} strokeOpacity="0.22" strokeWidth="0.7" />
      <circle
        cx="100"
        cy="100"
        r="84"
        stroke={accent}
        strokeOpacity="0.12"
        strokeWidth="0.6"
        strokeDasharray="1 7"
      />
      <g className={spin ? 'sigil-ring' : ''}>
        {ticks.map((tick, index) => (
          <line
            key={index}
            x1={tick.x1}
            y1={tick.y1}
            x2={tick.x2}
            y2={tick.y2}
            stroke={accent}
            strokeOpacity={tick.major ? 0.4 : 0.16}
            strokeWidth="0.6"
          />
        ))}
      </g>
      <g className={spin ? 'sigil-ring-reverse' : ''}>
        <circle
          cx="100"
          cy="100"
          r="72"
          stroke={accent}
          strokeOpacity="0.18"
          strokeWidth="0.5"
          strokeDasharray="3 12"
        />
      </g>
      {art(accent)}
    </svg>
  )
}
