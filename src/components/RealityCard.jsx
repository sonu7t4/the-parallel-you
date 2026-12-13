import { ArrowUpRight, Bookmark } from './Icons'
import Sigil from './Sigil'
import StatBar, { CARD_STATS, STAT_LABELS } from './StatBar'

const VECTOR_LABELS = {
  reach: 'Vector I / reach',
  expression: 'Vector II / expression',
  ground: 'Vector III / ground',
}

export default function RealityCard({ reality, saved, onOpen, onToggleSave, delay = 0 }) {
  return (
    <article
      className="reality-card anim-rise"
      style={{ '--accent': reality.accent, animationDelay: `${delay}ms` }}
    >
      <span className="card-letter pointer-events-none absolute -right-1 top-14 select-none" aria-hidden="true">
        {reality.letter}
      </span>

      <button
        type="button"
        onClick={() => onOpen(reality.id)}
        className="group relative z-10 flex flex-1 flex-col p-5 text-left sm:p-6"
        aria-label={`Enter the reality of ${reality.codename}`}
      >
        <div className="flex items-center justify-between gap-3">
          <span className="eyebrow !text-[8px] text-muted">Subject {reality.letter}</span>
          <span className="mono flex items-center gap-1.5 text-[7px] uppercase tracking-[0.14em] text-dim">
            <span className="h-1 w-1 rounded-full" style={{ backgroundColor: reality.accent }} />
            stable / {reality.stability}%
          </span>
        </div>

        <div className="mt-7 flex items-start justify-between gap-4 pr-6">
          <div>
            <p className="mono text-[7.5px] uppercase tracking-[0.18em] text-dim">
              {VECTOR_LABELS[reality.group]}
            </p>
            <h3 className="mt-2 text-[clamp(1.7rem,2.4vw,2.15rem)] font-medium uppercase leading-[0.95] tracking-[-0.045em] text-ink">
              {reality.codename}
            </h3>
          </div>
          <Sigil
            variant={reality.sigil}
            accent={reality.accent}
            className="h-[72px] w-[72px] shrink-0 opacity-90 transition-transform duration-700 group-hover:scale-105"
          />
        </div>

        <p className="serif-italic mt-5 text-[19px] leading-[1.2] text-ink/90">
          {reality.epithet}
        </p>
        <p className="mt-3 line-clamp-2 text-[11.5px] leading-[1.65] text-muted">
          {reality.role}
        </p>

        <div className="mono mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[7.5px] uppercase tracking-[0.1em] text-dim">
          <span>{reality.location}</span>
          <span className="h-[2px] w-[2px] rounded-full bg-white/25" />
          <span>{reality.branchAge}</span>
        </div>

        <p className="mt-5 border-l border-white/12 pl-3.5 text-[11.5px] leading-[1.7] text-muted/90">
          &ldquo;{reality.quote}&rdquo;
        </p>

        <div className="mt-auto grid grid-cols-2 gap-x-5 gap-y-3 pt-6">
          {CARD_STATS.map((key, index) => (
            <StatBar
              key={key}
              label={STAT_LABELS[key]}
              value={reality.stats[key]}
              delay={180 + delay + index * 60}
              compact
            />
          ))}
        </div>
      </button>

      <div className="relative z-10 flex items-center justify-between gap-3 border-t border-white/[0.07] px-5 py-3">
        <button
          type="button"
          onClick={() => onToggleSave(reality)}
          className="flex items-center gap-2 whitespace-nowrap font-mono text-[8px] uppercase tracking-[0.14em] text-dim transition-colors hover:text-ink"
          aria-pressed={saved}
          aria-label={saved ? `Remove ${reality.codename} from archive` : `Save ${reality.codename} to archive`}
        >
          <Bookmark
            size={13}
            filled={saved}
            className={saved ? 'text-[var(--accent)]' : ''}
          />
          {saved ? 'In archive' : 'Save reality'}
        </button>
        <button
          type="button"
          onClick={() => onOpen(reality.id)}
          className="group flex items-center gap-2 whitespace-nowrap font-mono text-[8px] uppercase tracking-[0.14em] transition-opacity hover:opacity-80"
          style={{ color: reality.accent }}
        >
          Enter reality
          <ArrowUpRight
            size={13}
            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </button>
      </div>
    </article>
  )
}
