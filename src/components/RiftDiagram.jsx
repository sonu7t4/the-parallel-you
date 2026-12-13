export default function RiftDiagram({ className = '', showLabels = true }) {
  return (
    <svg
      className={className}
      viewBox="0 0 720 720"
      fill="none"
      aria-hidden="true"
      style={{ overflow: 'visible' }}
    >
      <circle cx="360" cy="360" r="342" stroke="#f1eee7" strokeOpacity="0.08" strokeWidth="0.6" />
      <circle cx="360" cy="360" r="290" stroke="#f1eee7" strokeOpacity="0.06" strokeWidth="0.6" />
      <circle cx="360" cy="360" r="222" stroke="#f1eee7" strokeOpacity="0.09" strokeWidth="0.6" />
      <circle cx="360" cy="360" r="128" stroke="#f1eee7" strokeOpacity="0.07" strokeWidth="0.6" />

      <g className="sigil-ring">
        <circle
          cx="360"
          cy="360"
          r="316"
          stroke="#f1eee7"
          strokeOpacity="0.12"
          strokeWidth="0.6"
          strokeDasharray="1 11"
        />
      </g>

      <g className="sigil-ring-reverse">
        <circle
          cx="360"
          cy="360"
          r="252"
          stroke="#f1eee7"
          strokeOpacity="0.08"
          strokeWidth="0.6"
          strokeDasharray="4 16"
        />
      </g>

      <ellipse
        cx="360"
        cy="360"
        rx="300"
        ry="168"
        stroke="#f1eee7"
        strokeOpacity="0.07"
        strokeWidth="0.6"
        transform="rotate(-18 360 360)"
      />
      <ellipse
        cx="360"
        cy="360"
        rx="300"
        ry="168"
        stroke="#f1eee7"
        strokeOpacity="0.05"
        strokeWidth="0.6"
        transform="rotate(38 360 360)"
      />

      <path d="M360 18v22M360 680v22M18 360h22M680 360h22" stroke="#f1eee7" strokeOpacity="0.25" strokeWidth="0.8" />
      <path d="M88 88l14 14M632 632l-14-14M632 88l-14 14M88 632l14-14" stroke="#f1eee7" strokeOpacity="0.16" strokeWidth="0.8" />

      <g opacity="0.8">
        <line x1="360" y1="360" x2="360" y2="110" stroke="#e8b45c" strokeOpacity="0.22" strokeWidth="0.7" strokeDasharray="2 7" />
        <line x1="360" y1="360" x2="142" y2="473" stroke="#ef7e76" strokeOpacity="0.17" strokeWidth="0.7" strokeDasharray="2 7" />
        <line x1="360" y1="360" x2="578" y2="473" stroke="#5cd6c5" strokeOpacity="0.17" strokeWidth="0.7" strokeDasharray="2 7" />
      </g>

      <g className="orbit-node" style={{ animationDelay: '0s' }}>
        <circle cx="360" cy="110" r="13" fill="#e8b45c" fillOpacity="0.08" />
        <circle cx="360" cy="110" r="3.2" fill="#e8b45c" />
        <text x="376" y="106" fill="#918e98" fontFamily="'JetBrains Mono Variable', monospace" fontSize="8" letterSpacing="2">A</text>
        {showLabels && (
          <text x="376" y="120" fill="#918e98" fontFamily="'JetBrains Mono Variable', monospace" fontSize="5.5" letterSpacing="1.4" opacity="0.65">THE ONE WHO LEFT</text>
        )}
      </g>

      <g className="orbit-node" style={{ animationDelay: '-1.8s' }}>
        <circle cx="142" cy="473" r="11" fill="#ef7e76" fillOpacity="0.08" />
        <circle cx="142" cy="473" r="2.6" fill="#ef7e76" />
        <text x="118" y="496" fill="#918e98" fontFamily="'JetBrains Mono Variable', monospace" fontSize="8" letterSpacing="2">B</text>
        {showLabels && (
          <text x="118" y="510" fill="#918e98" fontFamily="'JetBrains Mono Variable', monospace" fontSize="5.5" letterSpacing="1.4" opacity="0.65">THE ONE WHO SANG</text>
        )}
      </g>

      <g className="orbit-node" style={{ animationDelay: '-3.4s' }}>
        <circle cx="578" cy="473" r="12" fill="#5cd6c5" fillOpacity="0.08" />
        <circle cx="578" cy="473" r="2.9" fill="#5cd6c5" />
        <text x="556" y="496" fill="#918e98" fontFamily="'JetBrains Mono Variable', monospace" fontSize="8" letterSpacing="2">C</text>
        {showLabels && (
          <text x="556" y="510" fill="#918e98" fontFamily="'JetBrains Mono Variable', monospace" fontSize="5.5" letterSpacing="1.4" opacity="0.65">THE ONE WHO STAYED</text>
        )}
      </g>

      <circle cx="360" cy="360" r="3" fill="#f1eee7" fillOpacity="0.85" />
      <circle cx="360" cy="360" r="16" stroke="#f1eee7" strokeOpacity="0.12" strokeWidth="0.8" />
      <path d="M360 338v-8M360 390v-8M338 360h-8M390 360h-8" stroke="#f1eee7" strokeOpacity="0.3" strokeWidth="0.8" />
    </svg>
  )
}
