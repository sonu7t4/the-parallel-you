import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Check, Close, Download, SignalMark } from './Icons'
import { formatDate } from '../lib/engine'

function ConvergencePaths({ realities }) {
  const accents = realities.map((reality) => reality.accent)
  return (
    <svg
      viewBox="0 0 1200 640"
      preserveAspectRatio="none"
      className="h-[560px] w-full"
      fill="none"
      aria-hidden="true"
    >
      <path
        className="convergence-path"
        style={{ '--path-accent': accents[0] }}
        d="M-40 40 C 210 40, 380 290, 600 320"
        strokeOpacity="0.18"
        strokeWidth="0.9"
        strokeDasharray="3 9"
      />
      <path
        className="convergence-path"
        style={{ '--path-accent': accents[1] }}
        d="M-40 600 C 220 600, 400 360, 600 320"
        strokeOpacity="0.2"
        strokeWidth="0.9"
        strokeDasharray="2 8"
      />
      <path
        className="convergence-path"
        style={{ '--path-accent': accents[2] }}
        d="M1240 190 C 950 190, 820 300, 600 320"
        strokeOpacity="0.22"
        strokeWidth="0.9"
        strokeDasharray="3 8"
      />
      <path
        className="convergence-path"
        style={{ '--path-accent': accents[0] }}
        d="M1240 560 C 990 560, 790 380, 600 320"
        strokeOpacity="0.1"
        strokeWidth="0.8"
        strokeDasharray="1 10"
      />
      <circle className="fill-amber" cx="600" cy="320" r="4" fillOpacity="0.8" />
      <circle className="stroke-amber" cx="600" cy="320" r="16" strokeOpacity="0.22" strokeWidth="0.8" />
      <circle className="stroke-ink" cx="600" cy="320" r="52" strokeOpacity="0.06" strokeWidth="0.7" />
      <circle className="stroke-ink" cx="600" cy="320" r="102" strokeOpacity="0.04" strokeWidth="0.7" strokeDasharray="1 12" />
    </svg>
  )
}

export default function Convergence({ open, session, onClose, onCommit, onDownload }) {
  const [draft, setDraft] = useState(session?.commitment ?? '')
  const [editing, setEditing] = useState(!session?.commitment)
  const scrollRef = useRef(null)

  useEffect(() => {
    if (!open) return
    function onKeyDown(event) {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    const node = scrollRef.current
    if (node) node.scrollTop = 0
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  useEffect(() => {
    if (!open) return
    setDraft(session?.commitment ?? '')
    setEditing(!session?.commitment)
  }, [open, session?.commitment])

  if (!open || !session) return null

  const recorded = Boolean(session.commitment)
  const canRecord = draft.trim().length >= 3

  function handleSubmit(event) {
    event.preventDefault()
    if (!canRecord) return
    onCommit(draft.trim())
    setEditing(false)
  }

  return (
    <div
      className="finale fixed inset-0 z-[110] overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="convergence-title"
      ref={scrollRef}
    >
      <div className="relative min-h-full">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-ink/[0.07] bg-void/82 px-5 py-3.5 backdrop-blur-xl md:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <SignalMark size={18} className="shrink-0" />
            <span className="mono truncate text-[8px] uppercase tracking-[0.18em] text-muted">
              Convergence<span className="hidden sm:inline"> log</span>
              <span className="mx-1.5 text-ink/20">/</span>
              Run {session.sessionId.slice(-4)}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="group flex shrink-0 items-center gap-2 whitespace-nowrap font-mono text-[8px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-ink"
          >
            Close<span className="hidden sm:inline"> channel</span>
            <Close size={14} className="transition-transform group-hover:rotate-90" />
          </button>
        </header>

        <div className="relative mx-auto max-w-[1200px] px-5 pb-20 pt-16 md:px-8 md:pt-24">
          <div className="pointer-events-none absolute inset-x-0 top-0 -z-0 opacity-90">
            <ConvergencePaths realities={session.realities} />
          </div>

          <header className="relative z-10 mx-auto max-w-4xl text-center">
            <p className="eyebrow flex items-center justify-center gap-2.5 text-muted anim-fade">
              <span className="pulse-dot !bg-amber after:!border-amber/40" />
              All three branches synchronized
            </p>
            <h1
              id="convergence-title"
              className="finale-quote anim-rise mt-7 text-[clamp(2.6rem,5.8vw,5.3rem)] text-ink"
            >
              They are not asking you
              <br />
              <span className="serif-italic text-bone">to become them.</span>
            </h1>
            <p
              className="mx-auto mt-7 max-w-xl text-[12.5px] leading-[1.9] text-muted anim-rise md:text-[13px]"
              style={{ animationDelay: '160ms' }}
            >
              Three versions of you survived the same question. They built different lives,
              different regrets, different kinds of love. Each one thinks they know what
              you&apos;re missing.
            </p>
            <p
              className="mx-auto mt-5 max-w-lg font-mono text-[7.5px] uppercase leading-relaxed tracking-[0.13em] text-dim/70 anim-fade"
              style={{ animationDelay: '300ms' }}
            >
              Source / &ldquo;{session.divergence}&rdquo;
            </p>
          </header>

          <section className="relative z-10 mt-14 grid border-y border-ink/[0.09] md:grid-cols-3 anim-rise" style={{ animationDelay: '260ms' }}>
            {session.realities.map((reality, index) => (
              <article
                key={reality.id}
                className={`relative p-5 sm:p-7 ${
                  index > 0 ? 'border-t border-ink/[0.08] md:border-l md:border-t-0' : ''
                }`}
                style={{ '--accent': reality.accent }}
              >
                <span
                  className="absolute left-0 top-0 h-px w-full opacity-50 md:w-auto"
                  style={{
                    background: `linear-gradient(90deg, ${reality.accent}, transparent)`,
                  }}
                />
                <div className="flex items-baseline justify-between gap-3">
                  <span className="accent serif-italic text-[42px] leading-none">
                    {reality.letter}
                  </span>
                  <span className="mono text-[7px] uppercase tracking-[0.15em] text-dim">
                    Subject / {reality.id}
                  </span>
                </div>
                <p className="mt-4 font-mono text-[8px] uppercase tracking-[0.16em] text-ink/70">
                  {reality.codename}
                </p>
                <p className="serif-italic mt-3 text-[18px] leading-[1.5] text-ink/85 sm:text-[19px]">
                  {reality.coreSignal}
                </p>
              </article>
            ))}
          </section>

          <section className="relative z-10 mx-auto mt-16 max-w-4xl text-center anim-rise" style={{ animationDelay: '100ms' }}>
            <div className="flex items-center justify-center gap-4">
              <span className="h-px w-12 bg-ink/15" />
              <p className="eyebrow !text-[8px] text-amber/80">The common frequency</p>
              <span className="h-px w-12 bg-ink/15" />
            </div>

            <h2 className="mt-7 text-[clamp(1.9rem,3.8vw,3.3rem)] font-medium leading-[1.02] tracking-[-0.04em] text-ink">
              None of them found certainty first.
              <br />
              <span className="serif-italic text-bone">They moved before it arrived.</span>
            </h2>

            <p className="mx-auto mt-7 max-w-xl text-[12.5px] leading-[1.95] text-muted">
              {session.realities.map((reality) => reality.codename).join(', ')} — three
              vocabularies, one mechanism. A life doesn&apos;t change at the moment you finally
              feel ready. It changes at the moment an honest next step is taken.
            </p>
          </section>

          <section className="relative z-10 mx-auto mt-14 max-w-4xl text-center anim-rise" style={{ animationDelay: '180ms' }}>
            <p className="finale-quote text-[clamp(2rem,4.4vw,4.15rem)] text-ink">
              The parallel you is not
              <br />
              another version of your life.
            </p>
            <p className="serif-italic mx-auto mt-4 max-w-3xl text-[clamp(1.8rem,3.6vw,3.2rem)] leading-[1.02] text-amber">
              It is the part of you that already knows.
            </p>
          </section>

          <section className="relative z-10 mx-auto mt-16 max-w-2xl anim-rise" style={{ animationDelay: '240ms' }}>
            <div className="border border-amber/25 bg-amber/[0.035] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="h-1 w-1 rounded-full bg-amber" />
                  <p className="eyebrow !text-[8px] text-amber/80">The only way back</p>
                </div>
                <span className="mono text-[7px] uppercase tracking-[0.14em] text-dim">
                  01 step / 07 days
                </span>
              </div>

              <h3 className="serif mt-4 text-[27px] leading-tight text-ink sm:text-[31px]">
                Make it leave the <span className="serif-italic text-bone">browser.</span>
              </h3>
              <p className="mt-2.5 text-[11.5px] leading-[1.8] text-muted">
                The rift is fiction. The next seven days are not. Name one thing you will
                do in your real life this week. Nothing grand. Something you can finish.
              </p>

              {recorded && !editing ? (
                <div className="mt-5 border-l border-amber/50 pl-4">
                  <div className="flex items-center gap-2">
                    <Check size={12} className="text-amber" />
                    <p className="font-mono text-[7px] uppercase tracking-[0.14em] text-amber/80">
                      Recorded / {session.commitmentAt ? formatDate(session.commitmentAt) : 'now'}
                    </p>
                  </div>
                  <p className="serif-italic mt-2 text-[21px] leading-[1.4] text-ink">
                    {session.commitment}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setDraft(session.commitment)
                      setEditing(true)
                    }}
                    className="mt-3 font-mono text-[7px] uppercase tracking-[0.12em] text-dim transition-colors hover:text-ink"
                  >
                    Record a different step
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-5">
                  <label htmlFor="commitment" className="sr-only">
                    One step you will take in the next seven days
                  </label>
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <input
                      id="commitment"
                      type="text"
                      value={draft}
                      onChange={(event) => setDraft(event.target.value.slice(0, 140))}
                      maxLength={140}
                      placeholder="Send one honest step into the world…"
                      className="h-11 min-w-0 flex-1 border border-ink/[0.13] bg-field/45 px-3.5 text-[12px] text-ink outline-none transition-colors placeholder:text-dim/60 focus:border-amber/45"
                    />
                    <button
                      type="submit"
                      disabled={!canRecord}
                      className="flex h-11 items-center justify-center gap-2 bg-amber px-4 font-mono text-[8px] uppercase tracking-[0.14em] text-[#08080a] transition-opacity hover:opacity-90 disabled:opacity-30"
                    >
                      Record step
                      <ArrowRight size={12} />
                    </button>
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <p className="font-mono text-[7px] uppercase tracking-[0.12em] text-dim/50">
                      Stored only in this browser
                    </p>
                    {draft.length > 110 && (
                      <span className="font-mono text-[7px] text-dim">{draft.length}/140</span>
                    )}
                  </div>
                </form>
              )}

              <div className="mt-5 border-t border-ink/[0.07] pt-4">
                <p className="serif-italic text-[16px] text-bone/80">
                  The experiment ends here. Your life does not.
                </p>
              </div>
            </div>
          </section>

          <div className="relative z-10 mx-auto mt-9 flex max-w-2xl flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={onDownload}
              className="btn-outline !px-4 !py-3"
            >
              <Download size={13} />
              Download transmission
            </button>
            <button
              type="button"
              onClick={onClose}
              className="group flex items-center gap-2.5 border border-amber/35 bg-amber/[0.06] px-4 py-3 font-mono text-[8px] uppercase tracking-[0.14em] text-amber transition-colors hover:bg-amber/10"
            >
              Return to the realities
              <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>

          <footer className="relative z-10 mt-16 flex flex-col items-center gap-3 border-t border-ink/[0.07] pt-6 sm:flex-row sm:justify-between">
            <p className="font-mono text-[7px] uppercase tracking-[0.16em] text-dim/60">
              The Parallel You / experiment nº 014
            </p>
            <p className="font-mono text-[7px] uppercase tracking-[0.16em] text-dim/40">
              Three branches · one origin · no way back
            </p>
          </footer>
        </div>
      </div>
    </div>
  )
}
