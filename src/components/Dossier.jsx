import { useState } from 'react'
import {
  ArrowRight,
  Bookmark,
  Check,
  ChevronLeft,
  Lock,
} from './Icons'
import Sigil from './Sigil'
import StatBar, { FULL_STATS, STAT_LABELS } from './StatBar'
import Transmission from './Transmission'
import Intervention from './Intervention'
import {
  formatDate,
  isUnlocked,
  realityResonance,
  RESONANCE_TARGET,
} from '../lib/engine'

const VECTOR_LABELS = {
  reach: 'Vector I / reach',
  expression: 'Vector II / expression',
  ground: 'Vector III / ground',
}

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'transmission', label: 'Transmission' },
]

function SectionHeading({ index, label, right }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <span className="mono text-[8px] accent">{index}</span>
        <span className="accent-line h-px w-7" />
        <h2 className="font-mono text-[8.5px] uppercase tracking-[0.2em] text-ink/75">
          {label}
        </h2>
      </div>
      {right && (
        <span className="mono hidden text-[7.5px] uppercase tracking-[0.14em] text-dim sm:block">
          {right}
        </span>
      )}
    </div>
  )
}

function CoreSignalPanel({ reality, unlocked, count, onOpenTransmission }) {
  const remaining = Math.max(0, RESONANCE_TARGET - count)

  if (!unlocked) {
    return (
      <section
        className="relative mt-10 overflow-hidden border p-5 sm:p-6"
        style={{
          borderColor: 'color-mix(in srgb, var(--accent-ink) 26%, transparent)',
          background: `linear-gradient(130deg, ${reality.accent}12, transparent 65%)`,
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Lock size={13} className="accent" />
            <p className="eyebrow !text-[8px] text-muted">Core signal / encrypted</p>
          </div>
          <span className="mono text-[8px] uppercase tracking-[0.14em] text-dim">
            {Math.min(count, RESONANCE_TARGET)} / {RESONANCE_TARGET} exchanges
          </span>
        </div>

        <h3 className="serif-italic mt-4 max-w-xl text-[23px] leading-[1.3] text-ink/90 sm:text-[27px]">
          One thing this version sees that you might not.
        </h3>
        <p className="mt-2.5 max-w-xl text-[11.5px] leading-relaxed text-muted">
          The channel responds to conversation, not commands. Three honest exchanges in the
          transmission will saturate it. {remaining > 0 ? `${remaining} remaining.` : 'Resolving…'}
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex w-28 gap-1">
            {[0, 1, 2].map((index) => (
              <span
                key={index}
                className="h-px flex-1"
                style={{
                  backgroundColor:
                    index < count ? reality.accent : 'rgb(var(--ink-rgb) / 0.12)',
                }}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={onOpenTransmission}
            className="group flex items-center gap-2 border px-3.5 py-2 font-mono text-[8px] uppercase tracking-[0.14em] transition-opacity hover:opacity-80"
            style={{
              borderColor: 'color-mix(in srgb, var(--accent-ink) 42%, transparent)',
              color: 'var(--accent-ink)',
            }}
          >
            Continue transmission
            <ArrowRight size={12} className="transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </section>
    )
  }

  return (
    <section
      className="relative mt-10 overflow-hidden border p-5 sm:p-7"
      style={{
        borderColor: 'color-mix(in srgb, var(--accent-ink) 36%, transparent)',
        background: `linear-gradient(120deg, ${reality.accent}14, transparent 60%)`,
      }}
    >
      <div
        className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full opacity-20 blur-[70px]"
        style={{ backgroundColor: reality.accent }}
      />
      <div className="relative flex items-center gap-2.5">
        <Check size={13} className="accent" />
        <p className="eyebrow !text-[8px] text-muted">Core signal / decrypted</p>
      </div>
      <p className="serif-italic relative mt-4 max-w-2xl text-[25px] leading-[1.38] text-ink sm:text-[29px]">
        {reality.coreSignal}
      </p>
      <p className="relative mt-4 font-mono text-[7px] uppercase tracking-[0.16em] text-dim">
        Delivered after resonance saturation / subject {reality.letter}
      </p>
    </section>
  )
}

function Overview({ reality, unlocked, count, onOpenTransmission, onOpenTimeline }) {
  return (
    <div>
      <section>
        <SectionHeading index="01" label="Origin file" right={`${reality.branchAge} / stable`} />
        <div className="mt-5 max-w-[72ch] space-y-4 text-[13px] leading-[1.9] text-muted">
          {reality.origin.map((paragraph, index) => (
            <p key={index} className={index === 0 ? 'dropcap' : ''}>
              {paragraph}
            </p>
          ))}
        </div>
        <p className="accent-border serif-italic mt-7 max-w-2xl border-l pl-5 text-[22px] leading-[1.4] text-ink/85 sm:text-[25px]">
          &ldquo;{reality.quote}&rdquo;
        </p>
      </section>

      <section className="mt-10 border-t border-ink/[0.07] pt-8">
        <SectionHeading index="02" label="A day in this life" />
        <div className="mt-5 grid gap-x-10 gap-y-5 sm:grid-cols-2">
          {reality.day.map((moment) => (
            <div key={moment.time} className="border-t border-ink/[0.07] pt-3">
              <span className="mono text-[9px] accent">{moment.time}</span>
              <p className="mt-1.5 text-[12px] leading-[1.75] text-muted">{moment.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10 border-t border-ink/[0.07] pt-8">
        <SectionHeading index="03" label="The ledger" right="What it gave / what it cost" />
        <div className="mt-5 grid gap-8 sm:grid-cols-2">
          <div>
            <p className="eyebrow !text-[8px] accent">What it gave</p>
            <ul className="mt-3.5 space-y-3">
              {reality.achievements.map((item) => (
                <li key={item} className="flex gap-3 text-[12px] leading-[1.7] text-muted">
                  <Check size={12} className="mt-1 shrink-0 accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow !text-[8px] text-coral/75">What it cost</p>
            <ul className="mt-3.5 space-y-3">
              {reality.regrets.map((item) => (
                <li key={item} className="flex gap-3 text-[12px] leading-[1.7] text-muted">
                  <span className="mt-[8px] h-[3px] w-[3px] shrink-0 rounded-full bg-coral/70" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CoreSignalPanel
        reality={reality}
        unlocked={unlocked}
        count={count}
        onOpenTransmission={onOpenTransmission}
      />

      <div className="mt-8 flex flex-wrap gap-2.5 border-t border-ink/[0.07] pt-6">
        <button type="button" onClick={onOpenTimeline} className="btn-outline group">
          Read the timeline
          <ArrowRight size={12} className="transition-transform group-hover:translate-x-0.5" />
        </button>
        <button type="button" onClick={onOpenTransmission} className="btn-outline group">
          {unlocked ? 'Return to the channel' : 'Ask them something'}
          <ArrowRight size={12} className="transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>
    </div>
  )
}

function TimelinePanel({ reality, session, onIntervene }) {
  const intervention = session.interventions[reality.id]
  const delivered = intervention ? reality.interventions[intervention] : null
  const events = [...reality.timeline]

  if (delivered) {
    events.push({
      ...delivered.event,
      isIntervention: true,
    })
  }

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <SectionHeading index="04" label="Branch log / chronological" />
          <h2 className="serif mt-4 text-[27px] leading-tight text-ink sm:text-[32px]">
            The road that{' '}
            <span className="serif-italic text-bone">actually happened.</span>
          </h2>
        </div>
        <p className="max-w-[290px] text-[11px] leading-relaxed text-muted">
          No montage, no soundtrack. Just the moments that bent the life. Every branch
          has one you don&apos;t see coming.
        </p>
      </div>

      <ol className="relative mt-8 space-y-8">
        <span className="timeline-line" aria-hidden="true" />
        {events.map((event, index) => {
          const isLast = index === events.length - 1
          return (
            <li key={`${event.mark}-${event.title}`} className="relative pl-7">
              <span className="timeline-node" data-active={isLast} aria-hidden="true" />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="mono text-[8px] uppercase tracking-[0.16em] accent">
                    {event.mark}
                  </span>
                  {event.isIntervention && (
                    <span className="border border-amber/30 px-1.5 py-0.5 font-mono text-[6.5px] uppercase tracking-[0.14em] text-amber/80">
                      Intervention
                    </span>
                  )}
                </div>
                <span className="mono text-[7px] uppercase tracking-[0.12em] text-dim/50">
                  {isLast ? 'Current record' : 'Archived'}
                </span>
              </div>
              <h3 className="mt-1.5 text-[16px] font-medium tracking-[-0.01em] text-ink/90">
                {event.title}
              </h3>
              <p className="mt-1 max-w-[65ch] text-[12px] leading-[1.8] text-muted">
                {event.text}
              </p>
            </li>
          )
        })}
      </ol>

      <Intervention reality={reality} intervention={intervention} onIntervene={onIntervene} />
    </div>
  )
}

function TransmissionPanel({ reality, session, typing, unlocked, onSend }) {
  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <SectionHeading index="05" label="Live channel / encrypted" />
          <h2 className="serif mt-4 text-[27px] leading-tight text-ink sm:text-[32px]">
            Ask the other{' '}
            <span className="serif-italic text-bone">you.</span>
          </h2>
        </div>
        <p className="max-w-[320px] text-[11px] leading-relaxed text-muted">
          They remember everything up to the fork. They are not you anymore — but they are
          the closest thing to it that exists.
        </p>
      </div>

      <div className="mt-5">
        <Transmission
          reality={reality}
          messages={session.chats[reality.id] ?? []}
          typing={typing}
          unlocked={unlocked}
          onSend={onSend}
        />
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-[7px] uppercase tracking-[0.13em] text-dim/60">
          Direct channel / local simulation / no third party
        </p>
        <p className="font-mono text-[7px] uppercase tracking-[0.13em] text-dim/40">
          Voice profile: {reality.voice}
        </p>
      </div>
    </div>
  )
}

export default function Dossier({
  session,
  reality,
  initialTab = 'overview',
  saved,
  typing,
  onBack,
  onNavigate,
  onToggleSave,
  onSend,
  onIntervene,
}) {
  const [tab, setTab] = useState(initialTab)
  const index = session.realities.findIndex((item) => item.id === reality.id)
  const prev = session.realities[(index + session.realities.length - 1) % session.realities.length]
  const next = session.realities[(index + 1) % session.realities.length]
  const unlocked = isUnlocked(session, reality.id)
  const count = realityResonance(session, reality.id)

  return (
    <main className="relative z-10 pt-[64px]" style={{ '--accent': reality.accent }}>
      <div className="mx-auto w-full max-w-[1520px] px-5 md:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/[0.06] py-3.5">
          <button
            type="button"
            onClick={onBack}
            className="group flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.15em] text-muted transition-colors hover:text-ink"
          >
            <ChevronLeft size={13} className="transition-transform group-hover:-translate-x-0.5" />
            All realities
          </button>

          <div className="flex items-center gap-4">
            <span className="mono text-[8px] uppercase tracking-[0.14em] text-dim">
              Subject {index + 1} / 03
            </span>
            <div className="flex border border-ink/[0.09]">
              <button
                type="button"
                onClick={() => onNavigate(prev.id, 'overview')}
                className="flex h-7 w-7 items-center justify-center border-r border-ink/[0.09] text-muted transition-colors hover:bg-ink/[0.04] hover:text-ink"
                aria-label={`Open previous subject, ${prev.codename}`}
              >
                <ChevronLeft size={12} />
              </button>
              <button
                type="button"
                onClick={() => onNavigate(next.id, 'overview')}
                className="flex h-7 w-7 items-center justify-center text-muted transition-colors hover:bg-ink/[0.04] hover:text-ink"
                aria-label={`Open next subject, ${next.codename}`}
              >
                <ArrowRight size={12} />
              </button>
            </div>
          </div>
        </div>

        <section className="py-8 lg:py-10">
          <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                <span className="eyebrow !text-[8px] text-muted">Subject {reality.letter}</span>
                <span className="h-[2px] w-[2px] rounded-full bg-ink/25" />
                <span className="eyebrow !text-[8px] text-dim">{VECTOR_LABELS[reality.group]}</span>
                <span className="h-[2px] w-[2px] rounded-full bg-ink/25" />
                <span className="mono flex items-center gap-1.5 text-[7.5px] uppercase tracking-[0.13em] accent">
                  <span className="h-1 w-1 rounded-full" style={{ backgroundColor: reality.accent }} />
                  Branch stable / {reality.stability}%
                </span>
              </div>

              <h1 className="display mt-4 text-[clamp(2.7rem,6.5vw,5.9rem)] uppercase">
                {reality.codename}
              </h1>
              <p className="serif-italic mt-4 max-w-3xl text-[23px] leading-[1.3] text-bone sm:text-[28px]">
                {reality.epithet}
              </p>
              <p className="mt-4 max-w-2xl text-[12.5px] leading-[1.75] text-muted">
                {reality.role}
              </p>

              <div className="mono mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[7.5px] uppercase tracking-[0.13em] text-dim">
                <span>{reality.location}</span>
                <span className="h-[2px] w-[2px] rounded-full bg-ink/20" />
                <span>{reality.branchAge}</span>
                <span className="h-[2px] w-[2px] rounded-full bg-ink/20" />
                <span>Voice / {reality.voice}</span>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onToggleSave(reality)}
                  className="btn-outline"
                  aria-pressed={saved}
                  style={
                    saved
                      ? {
                          borderColor: 'color-mix(in srgb, var(--accent-ink) 50%, transparent)',
                          color: 'var(--accent-ink)',
                          backgroundColor: `${reality.accent}14`,
                        }
                      : undefined
                  }
                >
                  <Bookmark size={13} filled={saved} />
                  {saved ? 'Saved to archive' : 'Save reality'}
                </button>
                <button
                  type="button"
                  onClick={() => setTab('transmission')}
                  className="group flex items-center gap-2.5 px-4 py-2.5 font-mono text-[8px] uppercase tracking-[0.15em] text-[#08080a] transition-opacity hover:opacity-85"
                  style={{ backgroundColor: reality.accent }}
                >
                  Open transmission
                  <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>

            <div className="relative hidden justify-self-end sm:block">
              <Sigil
                variant={reality.sigil}
                accent={reality.accent}
                className="h-[170px] w-[170px] lg:h-[200px] lg:w-[200px]"
              />
              <p className="mono mt-1 text-right text-[7px] uppercase tracking-[0.16em] text-dim/60">
                Subject {reality.letter} / {reality.id}
              </p>
            </div>
          </div>
        </section>

        <div className="sticky top-[64px] z-30 -mx-5 border-y border-ink/[0.07] bg-void/90 px-5 backdrop-blur-xl md:-mx-8 md:px-8">
          <div className="flex items-center justify-between gap-4">
            <div className="flex gap-7" role="tablist" aria-label="Reality sections">
              {TABS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  id={`tab-${item.id}`}
                  aria-selected={tab === item.id}
                  aria-controls={`panel-${item.id}`}
                  data-active={tab === item.id}
                  onClick={() => setTab(item.id)}
                  className="tab flex items-center gap-1.5"
                >
                  {item.label}
                  {item.id === 'transmission' && count > 0 && (
                    <span className="accent mono text-[7px] opacity-80">{count}</span>
                  )}
                </button>
              ))}
            </div>

            <div className="hidden items-center gap-2.5 sm:flex">
              <span className="mono text-[7px] uppercase tracking-[0.14em] text-dim">
                Resonance
              </span>
              <div className="flex gap-1">
                {[0, 1, 2].map((bar) => (
                  <span
                    key={bar}
                    className="h-[2px] w-4"
                    style={{
                      backgroundColor:
                        bar < count ? reality.accent : 'rgb(var(--ink-rgb) / 0.1)',
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-10 pb-10 pt-8 lg:grid-cols-[270px_minmax(0,1fr)] lg:gap-14">
          <aside className="order-2 lg:order-1">
            <div className="space-y-4 lg:sticky lg:top-[132px]">
              <div className="accent-border border bg-ink/[0.018] p-5">
                <div className="flex items-center justify-between">
                  <p className="eyebrow !text-[8px] text-muted">Subject telemetry</p>
                  <span className="mono text-[8px] text-dim">{reality.stability}%</span>
                </div>
                <div className="mt-5 space-y-3.5">
                  {FULL_STATS.map((key, statIndex) => (
                    <StatBar
                      key={key}
                      label={STAT_LABELS[key]}
                      value={reality.stats[key]}
                      delay={statIndex * 70}
                    />
                  ))}
                </div>
                <div className="mt-5 border-t border-ink/[0.07] pt-4">
                  <p className="eyebrow !text-[8px] text-dim">Personality</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {reality.traits.map((trait) => (
                      <span
                        key={trait}
                        className="border border-ink/[0.1] px-2 py-1 font-mono text-[7px] uppercase tracking-[0.08em] text-muted"
                      >
                        {trait}
                      </span>
                    ))}
                  </div>
                </div>
                <dl className="mt-4 space-y-2 border-t border-ink/[0.07] pt-4">
                  <div className="flex items-start justify-between gap-3">
                    <dt className="font-mono text-[7px] uppercase tracking-[0.12em] text-dim">Location</dt>
                    <dd className="text-right text-[10px] leading-relaxed text-muted">{reality.location}</dd>
                  </div>
                  <div className="flex items-start justify-between gap-3">
                    <dt className="font-mono text-[7px] uppercase tracking-[0.12em] text-dim">Branch age</dt>
                    <dd className="text-right text-[10px] leading-relaxed text-muted">{reality.branchAge}</dd>
                  </div>
                  <div className="flex items-start justify-between gap-3">
                    <dt className="font-mono text-[7px] uppercase tracking-[0.12em] text-dim">Subject</dt>
                    <dd className="text-right text-[10px] leading-relaxed text-muted">You / {reality.letter}</dd>
                  </div>
                </dl>
              </div>

              <div className="border border-ink/[0.07] bg-ink/[0.012] p-5">
                <p className="eyebrow !text-[8px] text-dim">Divergence trigger</p>
                <p className="serif-italic mt-3 text-[17px] leading-[1.45] text-ink/80">
                  &ldquo;{session.divergence}&rdquo;
                </p>
                <p className="mt-3 line-clamp-3 text-[10px] leading-relaxed text-muted/70">
                  {session.situation}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-ink/[0.06] pt-3">
                  <span className="mono text-[7px] uppercase tracking-[0.1em] text-dim">
                    Run {session.sessionId.slice(-4)}
                  </span>
                  <span className="mono text-[7px] uppercase tracking-[0.1em] text-dim">
                    {formatDate(session.createdAt)}
                  </span>
                </div>
              </div>
            </div>
          </aside>

          <div className="order-1 min-w-0 lg:order-2">
            {tab === 'overview' && (
              <div role="tabpanel" id="panel-overview" aria-labelledby="tab-overview">
                <Overview
                  reality={reality}
                  unlocked={unlocked}
                  count={count}
                  onOpenTransmission={() => setTab('transmission')}
                  onOpenTimeline={() => setTab('timeline')}
                />
              </div>
            )}

            {tab === 'timeline' && (
              <div role="tabpanel" id="panel-timeline" aria-labelledby="tab-timeline">
                <TimelinePanel
                  reality={reality}
                  session={session}
                  onIntervene={onIntervene}
                />
              </div>
            )}

            {tab === 'transmission' && (
              <div role="tabpanel" id="panel-transmission" aria-labelledby="tab-transmission">
                <TransmissionPanel
                  reality={reality}
                  session={session}
                  typing={typing}
                  unlocked={unlocked}
                  onSend={onSend}
                />
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ink/[0.07] py-6">
          <button
            type="button"
            onClick={() => onNavigate(prev.id, 'overview')}
            className="group flex items-center gap-2.5 text-left"
          >
            <ChevronLeft size={14} className="text-dim transition-transform group-hover:-translate-x-0.5" />
            <span>
              <span className="block font-mono text-[7px] uppercase tracking-[0.14em] text-dim">
                Previous subject
              </span>
              <span className="mt-0.5 block text-[12px] text-ink/80">{prev.codename}</span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate(next.id, 'overview')}
            className="group flex items-center gap-2.5 text-right"
          >
            <span>
              <span className="block font-mono text-[7px] uppercase tracking-[0.14em] text-dim">
                Next subject
              </span>
              <span className="mt-0.5 block text-[12px] text-ink/80">{next.codename}</span>
            </span>
            <ArrowRight size={14} className="text-dim transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </main>
  )
}
