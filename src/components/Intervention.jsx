import { useState } from 'react'
import { ArrowRight, Check } from './Icons'

export default function Intervention({ reality, intervention, onIntervene }) {
  const [choice, setChoice] = useState(null)
  const delivered = intervention ? reality.interventions[intervention] : null

  if (delivered) {
    return (
      <section className="mt-11 border-t border-ink/[0.08] pt-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Check size={13} className="accent" />
            <p className="eyebrow !text-[8px] text-muted">Channel intervention / delivered</p>
          </div>
          <span className="mono text-[8px] uppercase tracking-[0.14em] accent">
            {delivered.label}
          </span>
        </div>

        <div className="accent-border accent-soft-bg mt-5 border p-5 sm:p-6">
          <p className="eyebrow !text-[8px] text-dim">Outcome in this branch</p>
          <p className="serif-italic mt-3 text-[20px] leading-[1.45] text-ink sm:text-[23px]">
            {delivered.outcome}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-ink/[0.08] pt-4">
            <span className="mono text-[8px] uppercase tracking-[0.14em] accent">
              {delivered.event.mark}
            </span>
            <span className="h-[2px] w-[2px] rounded-full bg-ink/25" />
            <span className="text-[11px] text-muted">{delivered.event.title}</span>
          </div>
        </div>
        <p className="mt-3 font-mono text-[7px] uppercase tracking-[0.12em] text-dim/60">
          The branch has absorbed your message. Only one transmission can cross the rift.
        </p>
      </section>
    )
  }

  return (
    <section className="mt-11 border-t border-ink/[0.08] pt-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow !text-[8px] text-amber/75">Optional / irreversible</p>
          <h2 className="serif mt-2 text-[26px] leading-tight text-ink sm:text-[30px]">
            Open a channel.{' '}
            <span className="serif-italic text-bone">Change something.</span>
          </h2>
        </div>
        <p className="max-w-[380px] text-[11px] leading-relaxed text-muted">
          You can send one message back into this life. It will alter the branch — and
          only this branch. Choose carefully; there is no reply.
        </p>
      </div>

      <div className="mt-5 grid gap-2.5 sm:grid-cols-3">
        {Object.entries(reality.interventions).map(([key, option], index) => (
          <button
            key={key}
            type="button"
            onClick={() => setChoice(choice === key ? null : key)}
            data-selected={choice === key}
            className="choice-card"
            aria-pressed={choice === key}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="mono text-[7px] uppercase tracking-[0.16em] text-dim">
                0{index + 1} / {key}
              </span>
              <span
                className="h-1.5 w-1.5 rounded-full border"
                style={{
                  borderColor:
                    choice === key ? reality.accent : 'rgb(var(--ink-rgb) / 0.2)',
                  backgroundColor: choice === key ? reality.accent : 'transparent',
                }}
              />
            </div>
            <h3 className="mt-3 font-mono text-[9px] uppercase leading-[1.6] tracking-[0.1em] text-ink/85">
              {option.label}
            </h3>
            <p className="mt-2 text-[11px] leading-[1.65] text-muted">{option.preview}</p>
          </button>
        ))}
      </div>

      {choice && (
        <div className="anim-message mt-4 flex flex-wrap items-center justify-between gap-4 border border-ink/[0.09] bg-ink/[0.02] p-4">
          <p className="max-w-lg font-mono text-[8px] uppercase leading-relaxed tracking-[0.1em] text-dim">
            This action cannot be undone. The other version will feel it as a thought.
          </p>
          <button
            type="button"
            onClick={() => onIntervene(reality.id, choice)}
            className="group flex items-center gap-3 border px-4 py-2.5 font-mono text-[9px] uppercase tracking-[0.14em] transition-opacity hover:opacity-80"
            style={{
              borderColor: 'color-mix(in srgb, var(--accent-ink) 50%, transparent)',
              color: 'var(--accent-ink)',
              backgroundColor: `${reality.accent}14`,
            }}
          >
            Transmit to subject {reality.letter}
            <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      )}
    </section>
  )
}
