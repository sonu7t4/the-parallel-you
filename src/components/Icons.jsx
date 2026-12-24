export function ArrowRight({ className = '', size = 16 }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  )
}

export function ArrowUpRight({ className = '', size = 16 }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  )
}

export function ArchiveIcon({ className = '', size = 16 }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3.5" y="4.5" width="17" height="4.5" rx="0.5" />
      <path d="M5 9v10.5h14V9" />
      <path d="M9.5 13.5h5" />
    </svg>
  )
}

export function Bookmark({ className = '', size = 16, filled = false }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6.5 4.5h11v16L12 16.4l-5.5 4.1v-16Z" />
    </svg>
  )
}

export function Close({ className = '', size = 18 }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  )
}

export function ChevronLeft({ className = '', size = 16 }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m14 6-6 6 6 6" />
    </svg>
  )
}

export function Download({ className = '', size = 16 }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3.5v12" />
      <path d="m7 11 5 5 5-5" />
      <path d="M4.5 20.5h15" />
    </svg>
  )
}

export function Send({ className = '', size = 16 }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 12 20 4l-5 16-3.5-6.5L4 12Z" />
      <path d="m11.5 13.5 4-4" />
    </svg>
  )
}

export function Plus({ className = '', size = 14 }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M12 4v16M4 12h16" />
    </svg>
  )
}

export function Lock({ className = '', size = 14 }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="5" y="10.5" width="14" height="10" rx="1" />
      <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" />
      <path d="M12 14.5v2" />
    </svg>
  )
}

export function Check({ className = '', size = 14 }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m5 12 4.5 4.5L19 7" />
    </svg>
  )
}

export function Copy({ className = '', size = 14 }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="8.5" y="8.5" width="11" height="11" rx="1" />
      <path d="M15.5 8.5V5.5a1 1 0 0 0-1-1h-10a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3" />
    </svg>
  )
}

export function SignalMark({ className = '', size = 30 }) {
  return (
    <svg
      className={className}
      width={size}
      height={size * 1.15}
      viewBox="0 0 32 38"
      fill="none"
      aria-hidden="true"
    >
      <ellipse cx="16" cy="19" rx="11" ry="16" stroke="currentColor" strokeWidth="1" opacity="0.55" />
      <ellipse cx="16" cy="19" rx="11" ry="16" stroke="currentColor" strokeWidth="1" opacity="0.2" transform="rotate(60 16 19)" />
      <ellipse cx="16" cy="19" rx="11" ry="16" stroke="currentColor" strokeWidth="1" opacity="0.2" transform="rotate(-60 16 19)" />
      <circle cx="16" cy="19" r="1.6" fill="currentColor" />
      <circle cx="16" cy="4.5" r="2.1" className="fill-amber" />
      <circle cx="25.5" cy="25" r="1.4" fill="currentColor" opacity="0.55" />
      <circle cx="6.5" cy="25" r="1.4" fill="currentColor" opacity="0.55" />
    </svg>
  )
}

export function Sun({ className = '', size = 16 }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2.2M12 19.3v2.2M4.4 4.4l1.6 1.6M18 18l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.4 19.6 6 18M18 6l1.6-1.6" />
    </svg>
  )
}

export function Moon({ className = '', size = 16 }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20.2 14.6A8.2 8.2 0 0 1 9.4 3.8a8.2 8.2 0 1 0 10.8 10.8Z" />
    </svg>
  )
}

export function Sound({ className = '', size = 16, on = false }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path d="M4 9.5v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity={on ? 1 : 0.45} />
      <path d="M8 7v10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity={on ? 0.9 : 0.7} />
      <path d="M12 4.5v15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity={on ? 0.75 : 0.5} />
      <path d="M16 7v10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity={on ? 0.9 : 0.3} />
      <path d="M20 9.5v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity={on ? 1 : 0.2} />
    </svg>
  )
}
