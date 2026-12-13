import { useState } from 'react'
import { ArrowRight } from './Icons'
import RiftDiagram from './RiftDiagram'
import { formatDate, userMessageCount } from '../lib/engine'

const SAMPLES = [
  {
    label: 'The company at 19',
    situation:
      "I'm a 22-year-old computer science student, good at code, secretly scared I'm playing it too safe.",
    divergence: 'What if I had started a company at nineteen instead of finishing my degree?',
  },
  {
    label: 'The music abroad',
    situation:
      "I'm a designer in a stable job, quietly wondering if I chose safety over the work I actually love.",
    divergence: 'What if I had moved abroad to make music instead?',
  },
  {
    label: 'The terrifying yes',
    situation:
      "I'm about to graduate and everyone expects me to know what I'm doing.",
    divergence: 'What if I had said yes to the life that scared me?',
  },
]

const TICKER = [
  'Meet the person you could have become',
  'Three branches / one origin',
  'The future is not fixed',
  'Your alternate self is waiting',
  'Identity is a verb',
  'Every choice leaves a shadow',
  'Nothing leaves this browser',
  'Experiment nº 014',
]

function Marquee() {
  return (
    <div className="marquee relative z-10" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <div className="flex" key={copy}>
            {TICKER.map((item) => (
              <span className="marquee-item" key={`${copy}-${item}`}>
                <span className="marquee-dot" />
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Landing({ session, onGenerate, onResume }) {
  const [situation, setSituation] = useState('')
  const [divergence, setDivergence] = useState('')

  const canBegin = situation.trim().length >= 8 && divergence.trim().length >= 8

  const resonanceCount = session
    ? session.realities.filter((reality) => userMessageCount(session.chats[reality.id]) >= 3).length
    : 0

  function applySample(sample) {
    setSituation(sample.situation)
    setDivergence(sample.divergence)
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!canBegin) return
    onGenerate({ situation: situation.trim(), divergence: divergence.trim() })
  }

  return (
    <main className="relative z-10 flex min-h-[100svh] flex-col pt-[64px]">
      <div className="mx-auto flex w-full max-w-[1520px] flex-1 flex-col px-5 md:px-8">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] py-4">
          <p className="eyebrow text-dim">
            Experiment nº 014 <span className="mx-2 text-white/15">/</span> Identity divergence engine
          </p>
          <p className="eyebrow flex items-center gap-2 text-dim">
            <span className="pulse-dot" />
            Rift stable
            <span className="ml-1 hidden text-white/20 sm:inline">—</span>
            <span className="hidden text-dim/70 sm:inline">Public terminal</span>
          </p>
        </div>

        <div className="grid grid-cols-1 flex-1 items-center gap-14 py-12 lg:grid-cols-[1.04fr_0.96fr] lg:gap-16 lg:py-8">
          <div className="relative min-w-0">
            <div className="pointer-events-none absolute -right-[14%] top-1/2 hidden w-[82%] max-w-[720px] -translate-y-1/2 opacity-70 xl:block">
              <RiftDiagram showLabels={false} />
            </div>

            <div className="relative z-10">
              <h1 className="hero-title anim-rise" aria-label="The Parallel You">
                <span className="block">THE</span>
                <span className="block">PARALLEL</span>
                <span className="block">
                  <span className="serif-italic text-gradient-bone pr-2 text-[1.04em] font-normal">
                    you.
                  </span>
                </span>
              </h1>

              <div className="mt-9 flex items-center gap-4 anim-rise" style={{ animationDelay: '120ms' }}>
                <span className="h-px w-9 bg-white/25" />
                <p className="serif-italic text-xl text-bone md:text-[26px]">
                  Meet the person you could have become.
                </p>
              </div>

              <p
                className="mt-6 max-w-[440px] text-[13.5px] leading-[1.75] text-muted anim-rise md:text-sm"
                style={{ animationDelay: '220ms' }}
              >
                Describe the life you are living. Name the decision you can&apos;t stop
                replaying. The engine will split you into three versions who took the other
                road — then let you talk to them.
              </p>

              <div
                className="mt-10 hidden max-w-[520px] grid-cols-3 gap-4 border-t border-white/[0.08] pt-4 md:grid anim-fade"
                style={{ animationDelay: '400ms' }}
              >
                {[
                  ['01', 'Enter the vector'],
                  ['02', 'Name the divergence'],
                  ['03', 'Talk to yourself'],
                ].map(([number, label]) => (
                  <div key={number}>
                    <span className="mono text-[9px] text-[#e8b45c]/70">{number}</span>
                    <p className="mt-1 font-mono text-[8px] uppercase leading-relaxed tracking-[0.13em] text-dim">
                      {label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="relative w-full min-w-0 max-w-[580px] justify-self-end">
            <div className="console anim-rise" style={{ animationDelay: '160ms' }}>
              <div className="console-topbar">
                <span>Calibration console</span>
                <span className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-[#e8b45c]/70" />
                  Form 02-B
                </span>
              </div>

              <form onSubmit={handleSubmit} className="p-5 sm:p-7">
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <p className="eyebrow text-ink/65">Subject intake</p>
                    <h2 className="serif-italic mt-2 text-[26px] leading-[1.05] text-ink sm:text-[30px]">
                      Two coordinates.
                      <br />
                      Three lives.
                    </h2>
                  </div>
                  <span className="mono mt-1 shrink-0 text-[8px] tracking-[0.14em] text-dim">
                    EST. 3 MIN
                  </span>
                </div>

                {session && (
                  <button
                    type="button"
                    onClick={onResume}
                    className="group mt-5 flex w-full items-center justify-between gap-4 border border-dashed border-white/15 bg-white/[0.018] px-3 py-2.5 text-left transition-colors hover:border-[#e8b45c]/35 hover:bg-[#e8b45c]/[0.035]"
                  >
                    <div className="min-w-0">
                      <p className="eyebrow !text-[8px] text-[#e8b45c]/75">
                        Unfinished run / {formatDate(session.createdAt)}
                      </p>
                      <p className="mt-1 truncate text-[11px] text-muted">
                        &ldquo;{session.divergence}&rdquo;
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <span className="mono text-[8px] text-dim">
                        {resonanceCount}/3 OPEN
                      </span>
                      <ArrowRight size={13} className="text-[#e8b45c] transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </button>
                )}

                <div className="mt-6">
                  <div className="flex items-end justify-between">
                    <label htmlFor="situation" className="eyebrow !text-[9px] text-ink/75">
                      01 — Current coordinates
                    </label>
                    <span className="mono text-[8px] text-dim">{situation.length}/300</span>
                  </div>
                  <textarea
                    id="situation"
                    name="situation"
                    rows={3}
                    maxLength={300}
                    value={situation}
                    onChange={(event) => setSituation(event.target.value)}
                    placeholder="I'm a 23-year-old design student in Manila, afraid I'm playing it too safe…"
                    className="console-field mt-2"
                  />
                </div>

                <div className="mt-5">
                  <div className="flex items-end justify-between">
                    <label htmlFor="divergence" className="eyebrow !text-[9px] text-ink/75">
                      02 — The unopened door
                    </label>
                    <span className="mono text-[8px] text-dim">{divergence.length}/300</span>
                  </div>
                  <textarea
                    id="divergence"
                    name="divergence"
                    rows={2}
                    maxLength={300}
                    value={divergence}
                    onChange={(event) => setDivergence(event.target.value)}
                    placeholder="What if I had moved abroad to study music instead?"
                    className="console-field mt-2"
                  />
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-1.5">
                  <span className="mono mr-1 text-[8px] uppercase tracking-[0.14em] text-dim">
                    Borrow a divergence
                  </span>
                  {SAMPLES.map((sample) => (
                    <button
                      key={sample.label}
                      type="button"
                      onClick={() => applySample(sample)}
                      className="chip"
                      title={`${sample.situation}\n\n${sample.divergence}`}
                    >
                      <span className="h-[3px] w-[3px] rounded-full bg-[#e8b45c]/70" />
                      {sample.label}
                    </button>
                  ))}
                </div>

                <button type="submit" disabled={!canBegin} className="btn-rift mt-6">
                  <span>Open the rift</span>
                  <ArrowRight size={18} className="btn-arrow" />
                </button>

                <div className="mt-3.5 flex items-start gap-2">
                  <span className="mt-[5px] h-[3px] w-[3px] shrink-0 rounded-full bg-white/25" />
                  <p className="font-mono text-[8px] leading-relaxed tracking-[0.04em] text-dim">
                    No sign-up. Nothing leaves this browser. The simulation is imaginary;
                    the questions are not.
                  </p>
                </div>

                {session && (
                  <p className="mt-2 font-mono text-[8px] leading-relaxed tracking-[0.04em] text-[#e8b45c]/45">
                    A new run will replace the active one. Saved fragments stay in the archive.
                  </p>
                )}
              </form>
            </div>

            <p className="mt-3 text-right font-mono text-[8px] uppercase tracking-[0.16em] text-dim/60">
              Facility 07 — Earth
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] py-3">
          <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-dim/70">
            A small science-fiction experiment / built for the web
          </p>
          <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-dim/50">
            No. 014 — The version of you who keeps wondering
          </p>
        </div>
      </div>

      <Marquee />
    </main>
  )
}
