import { useEffect, useRef, useState } from 'react'
import { ArrowRight } from './Icons'
import { ARCHETYPES } from '../data/index.js'

const CANDIDATES = ARCHETYPES.length

const LINES = [
  { label: 'anchoring to your coordinates', result: 'LOCKED' },
  { label: 'parsing divergence vector', result: 'PARSED' },
  { label: `seeding ${CANDIDATES} candidate timelines`, result: String(CANDIDATES).padStart(2, '0') },
  { label: 'testing coherence / personality / regret', result: 'RUN' },
  { label: 'three branches survived', result: '03' },
  { label: 'opening a stable channel', result: 'OPEN' },
]

const R = 132
const CIRCUMFERENCE = 2 * Math.PI * R

export default function Calibration({ input, onComplete }) {
  const [progress, setProgress] = useState(0)
  const [lineIndex, setLineIndex] = useState(1)
  const completeRef = useRef(onComplete)
  completeRef.current = onComplete

  useEffect(() => {
    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const duration = reduceMotion ? 900 : 3800
    const start = performance.now()
    let finishTimer

    const interval = window.setInterval(() => {
      const elapsed = performance.now() - start
      const next = Math.min(100, Math.round((elapsed / duration) * 100))
      setProgress(next)
      setLineIndex(Math.min(LINES.length, Math.max(1, Math.ceil((next / 100) * LINES.length))))
      if (next >= 100) {
        window.clearInterval(interval)
        finishTimer = window.setTimeout(() => completeRef.current?.(), reduceMotion ? 120 : 520)
      }
    }, 60)

    return () => {
      window.clearInterval(interval)
      window.clearTimeout(finishTimer)
    }
  }, [])

  return (
    <main className="calibration-stage relative z-10 flex min-h-[100svh] flex-col pt-[64px]">
      <div className="mx-auto flex w-full max-w-[1260px] flex-1 flex-col px-5 pb-10 pt-5 md:px-8">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] pb-3">
          <p className="eyebrow text-dim">
            Resolving experiment nº 014 <span className="mx-2 text-white/15">/</span> Channel 03
          </p>
          <p className="eyebrow flex items-center gap-2 text-[#e8b45c]/70">
            <span className="pulse-dot !bg-[#e8b45c] after:!border-[#e8b45c]/40" />
            Do not close the channel
          </p>
        </div>

        <div className="grid flex-1 items-center gap-10 py-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:py-6">
          <div className="relative mx-auto flex w-full max-w-[420px] items-center justify-center">
            <div className="relative aspect-square w-full">
              <svg viewBox="0 0 320 320" className="h-full w-full -rotate-90" aria-hidden="true">
                <circle cx="160" cy="160" r="150" stroke="rgba(241,238,231,0.08)" strokeWidth="0.7" />
                <circle
                  cx="160"
                  cy="160"
                  r="143"
                  stroke="rgba(241,238,231,0.1)"
                  strokeWidth="0.6"
                  strokeDasharray="1 9"
                />
                <circle
                  cx="160"
                  cy="160"
                  r={R}
                  stroke="rgba(241,238,231,0.08)"
                  strokeWidth="1"
                />
                <circle
                  cx="160"
                  cy="160"
                  r={R}
                  stroke="#e8b45c"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeDasharray={CIRCUMFERENCE}
                  strokeDashoffset={CIRCUMFERENCE * (1 - progress / 100)}
                  style={{ transition: 'stroke-dashoffset 120ms linear' }}
                />
                <circle cx="160" cy="160" r="118" stroke="rgba(241,238,231,0.06)" strokeWidth="0.6" />
              </svg>

              <div className="pointer-events-none absolute inset-0">
                <div className="absolute inset-[8%] rounded-full opacity-60">
                  <div className="calibration-scan" />
                </div>
                <div className="absolute left-1/2 top-[8.5%] -translate-x-1/2">
                  <span className="block h-1.5 w-1.5 rounded-full bg-[#e8b45c] shadow-[0_0_14px_rgba(232,180,92,0.6)]" />
                </div>
                <div className="absolute bottom-[17%] left-[12%]">
                  <span className="block h-1 w-1 rounded-full bg-[#ef7e76]/70" />
                </div>
                <div className="absolute bottom-[17%] right-[12%]">
                  <span className="block h-1 w-1 rounded-full bg-[#5cd6c5]/70" />
                </div>
              </div>

              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="mono text-[8px] uppercase tracking-[0.24em] text-dim">
                  Signal resolution
                </span>
                <div className="mt-2 flex items-start">
                  <span className="mono text-[60px] font-light leading-none tracking-[-0.06em] text-ink">
                    {String(progress).padStart(3, '0')}
                  </span>
                  <span className="mono mt-2 text-[13px] text-[#e8b45c]">%</span>
                </div>
                <span className="mt-3 h-px w-12 bg-white/10" />
                <span className="mono mt-3 text-[8px] uppercase tracking-[0.2em] text-muted">
                  {progress < 100 ? 'Resolving' : 'Branches found'}
                </span>
              </div>
            </div>

            <div className="absolute inset-x-0 -bottom-2 flex justify-between px-2 font-mono text-[7px] uppercase tracking-[0.16em] text-dim/60">
              <span>A / Reach</span>
              <span>B / Express</span>
              <span>C / Keep</span>
            </div>
          </div>

          <div className="w-full max-w-[620px] justify-self-end">
            <p className="eyebrow text-[#e8b45c]/70">Live resolution / the other side</p>
            <h1 className="serif mt-3 text-[clamp(2.4rem,4.6vw,4.2rem)] leading-[0.98] tracking-[-0.03em]">
              Listening for
              <br />
              <span className="serif-italic text-bone">the other you.</span>
            </h1>

            <div className="mt-6 grid gap-3 border-y border-white/[0.07] py-4 sm:grid-cols-2">
              <div>
                <p className="eyebrow !text-[8px] text-dim">Current vector</p>
                <p className="mt-1.5 line-clamp-3 text-[11px] leading-relaxed text-muted">
                  &ldquo;{input.situation}&rdquo;
                </p>
              </div>
              <div className="sm:border-l sm:border-white/[0.07] sm:pl-4">
                <p className="eyebrow !text-[8px] text-dim">Divergence</p>
                <p className="mt-1.5 line-clamp-3 text-[11px] leading-relaxed text-muted">
                  &ldquo;{input.divergence}&rdquo;
                </p>
              </div>
            </div>

            <div className="mt-5 border border-white/[0.08] bg-black/25 px-4 py-3.5 font-mono text-[10px] leading-[1.9] tracking-[0.01em]">
              <div className="mb-1 flex items-center justify-between text-[8px] uppercase tracking-[0.18em] text-dim">
                <span>Calibration log</span>
                <span>Local / encrypted by silence</span>
              </div>
              {LINES.map((line, index) => {
                if (index >= lineIndex) return null
                const isLast = index === lineIndex - 1
                const complete = progress >= 100 || index < lineIndex - 1
                return (
                  <div
                    key={line.label}
                    className="terminal-line flex items-baseline justify-between gap-4"
                  >
                    <span className={isLast && !complete ? 'text-ink/80' : 'text-muted/70'}>
                      <span className="mr-2 text-[#e8b45c]/60">&gt;</span>
                      {line.label}
                      {isLast && !complete ? '…' : ''}
                    </span>
                    <span
                      className={
                        isLast && !complete
                          ? 'text-[#e8b45c]/70'
                          : 'text-[#5cd6c5]/60'
                      }
                    >
                      {isLast && !complete ? '···' : line.result}
                    </span>
                  </div>
                )
              })}
              {lineIndex >= LINES.length && (
                <div className="mt-1 flex items-center gap-2 border-t border-white/[0.06] pt-2 text-[8px] uppercase tracking-[0.16em] text-[#5cd6c5]/70">
                  <span className="pulse-dot" />
                  Channel open. Entering the branches.
                </div>
              )}
            </div>

            <div className="mt-4 flex items-center justify-between">
              <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-dim/60">
                Est. 3 seconds / one irreversible experiment
              </p>
              <button
                type="button"
                onClick={onComplete}
                className="btn-quiet flex items-center gap-2"
              >
                Skip the theatre
                <ArrowRight size={12} />
              </button>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/[0.06] pt-3">
          <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-dim/50">
            Processing is local / the feelings are not
          </span>
          <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-dim/50">
            Do not adjust your reality
          </span>
        </div>
      </div>

      <span className="sr-only" role="status" aria-live="polite">
        Resolving alternate realities, {progress} percent complete.
      </span>
    </main>
  )
}
