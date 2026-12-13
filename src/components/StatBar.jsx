export const STAT_LABELS = {
  ambition: 'Ambition',
  peace: 'Peace',
  warmth: 'Warmth',
  freedom: 'Freedom',
  means: 'Means',
}

export const CARD_STATS = ['ambition', 'peace', 'warmth', 'freedom']
export const FULL_STATS = ['ambition', 'peace', 'warmth', 'freedom', 'means']

export default function StatBar({ label, value, delay = 0, compact = false }) {
  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <span
          className={
            compact
              ? 'font-mono text-[7px] uppercase tracking-[0.13em] text-dim'
              : 'font-mono text-[8px] uppercase tracking-[0.15em] text-dim'
          }
        >
          {label}
        </span>
        <span className="mono text-[8px] tabular-nums text-muted/80">
          {String(value).padStart(2, '0')}
        </span>
      </div>
      <div className={`stat-track ${compact ? 'mt-1' : 'mt-1.5'}`}>
        <span
          className="stat-fill"
          style={{ width: `${value}%`, animationDelay: `${delay}ms` }}
        />
      </div>
    </div>
  )
}
