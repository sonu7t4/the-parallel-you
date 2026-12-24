import { ArrowRight, Plus } from './Icons'
import RealityCard from './RealityCard'
import { allResonant, formatDate, isUnlocked, realityResonance } from '../lib/engine'

export default function RealityGrid({
  session,
  savedKeys,
  onOpenReality,
  onToggleSave,
  onNewRun,
  onOpenConvergence,
}) {
  const resonant = allResonant(session)
  const unlockedCount = session.realities.filter((reality) => isUnlocked(session, reality.id)).length

  return (
    <main className="relative z-10 pt-[64px]">
      <div className="mx-auto w-full max-w-[1520px] px-5 pb-8 md:px-8">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/[0.06] py-4">
          <p className="eyebrow text-dim">
            Divergence resolved <span className="mx-2 text-ink/15">/</span> 03 stable branches
          </p>
          <p className="eyebrow flex items-center gap-2 text-dim">
            <span className="h-1 w-1 rounded-full bg-mint/80" />
            Run {session.sessionId.slice(-4)} · {formatDate(session.createdAt)}
          </p>
        </div>

        <section className="py-11 lg:py-14">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-[1fr_320px]">
            <div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  {session.realities.map((reality) => (
                    <span
                      key={reality.id}
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: reality.accent }}
                    />
                  ))}
                </div>
                <p className="eyebrow text-muted">The rift has chosen</p>
              </div>

              <h1 className="display mt-5 text-[clamp(2.8rem,6.2vw,6.2rem)]">
                Three versions of you{' '}
                <br />
                <span className="serif-italic text-bone">made it through.</span>
              </h1>
            </div>

            <div className="lg:pb-2">
              <p className="max-w-[340px] text-[13px] leading-[1.85] text-muted">
                They share every memory up to the fork. After that, none of them agree on
                who you are.
              </p>
              <p className="serif-italic mt-4 max-w-[330px] text-[18px] leading-[1.35] text-ink/80">
                Open each one. Ask what they know that you don&apos;t.
              </p>
            </div>
          </div>

          <div className="mt-9 grid gap-px border border-ink/[0.08] bg-ink/[0.065] md:grid-cols-2 xl:grid-cols-[1fr_1fr_auto]">
            <div className="bg-surface p-4 sm:p-5">
              <p className="eyebrow !text-[8px] text-dim">Current vector</p>
              <p className="mt-2 line-clamp-2 text-[11.5px] leading-relaxed text-muted">
                {session.situation}
              </p>
            </div>
            <div className="bg-surface p-4 sm:p-5">
              <p className="eyebrow !text-[8px] text-dim">The divergence</p>
              <p className="mt-2 line-clamp-2 text-[11.5px] leading-relaxed text-muted">
                {session.divergence}
              </p>
            </div>
            <div className="flex items-center justify-between gap-4 bg-surface p-4 sm:p-5 xl:min-w-[190px] xl:flex-col xl:items-start xl:justify-between">
              <p className="mono text-[8px] uppercase tracking-[0.14em] text-dim">
                Subject / you
              </p>
              <button
                type="button"
                onClick={onNewRun}
                className="group flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.14em] text-ink/70 transition-colors hover:text-ink"
              >
                <Plus size={11} />
                New divergence
              </button>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {session.realities.map((reality, index) => (
              <RealityCard
                key={reality.id}
                reality={reality}
                saved={savedKeys.has(`${session.sessionId}:${reality.letter}`)}
                onOpen={(id) => onOpenReality(id, 'overview')}
                onToggleSave={onToggleSave}
                delay={80 + index * 110}
              />
            ))}
          </div>

          <section className="relative mt-5 overflow-hidden border border-ink/[0.08] bg-surface/60">
            <div
              className="pointer-events-none absolute -right-24 -top-28 h-64 w-64 rounded-full opacity-25 blur-[80px]"
              style={{ backgroundColor: resonant ? 'rgb(var(--amber-rgb))' : 'rgb(var(--mint-rgb))' }}
            />
            <div className="relative grid gap-7 p-5 sm:p-7 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className={resonant ? 'pulse-dot !bg-amber after:!border-amber/40' : 'pulse-dot'} />
                  <p className="eyebrow !text-[8px] text-muted">Convergence protocol</p>
                </div>
                <h2 className="serif mt-3 text-[26px] leading-tight text-ink sm:text-[31px]">
                  Each one sees something{' '}
                  <span className="serif-italic text-bone">you might be overlooking.</span>
                </h2>
                <p className="mt-2.5 max-w-2xl text-[11.5px] leading-relaxed text-muted">
                  Three real exchanges with each reality will saturate their channel and
                  decrypt their core signal. All three signals unlock the final transmission.
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {session.realities.map((reality) => {
                    const unlocked = isUnlocked(session, reality.id)
                    const count = realityResonance(session, reality.id)
                    return (
                      <button
                        key={reality.id}
                        type="button"
                        onClick={() => onOpenReality(reality.id, 'transmission')}
                        className="group flex items-center gap-2 border border-ink/[0.09] bg-ink/[0.02] px-2.5 py-1.5 font-mono text-[8px] uppercase tracking-[0.1em] text-dim transition-colors hover:border-ink/20 hover:text-ink"
                        style={
                          unlocked
                            ? {
                                '--accent': reality.accent,
                                borderColor:
                                  'color-mix(in srgb, var(--accent-ink) 45%, transparent)',
                                color: 'var(--accent-ink)',
                              }
                            : undefined
                        }
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{
                            backgroundColor: unlocked
                              ? reality.accent
                              : 'rgb(var(--ink-rgb) / 0.16)',
                          }}
                        />
                        {reality.letter} / {unlocked ? 'saturated' : `${Math.min(count, 3)} of 3`}
                        <ArrowRight
                          size={10}
                          className="opacity-0 transition-opacity group-hover:opacity-60"
                        />
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="flex flex-col items-start gap-3 lg:min-w-[250px] lg:items-end">
                <span className="mono text-[8px] uppercase tracking-[0.16em] text-dim">
                  {unlockedCount} / 03 core signals
                </span>
                <div className="flex w-full gap-1 lg:w-[210px]">
                  {session.realities.map((reality) => (
                    <span
                      key={reality.id}
                      className="h-px flex-1"
                      style={{
                        backgroundColor: isUnlocked(session, reality.id)
                          ? reality.accent
                          : 'rgb(var(--ink-rgb) / 0.1)',
                      }}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={onOpenConvergence}
                  disabled={!resonant}
                  className={`btn-outline w-full justify-between lg:w-[210px] ${
                    resonant ? '!border-amber/40 !text-amber hover:!bg-amber/[0.06]' : ''
                  }`}
                >
                  {resonant ? 'Open final signal' : 'Channels incomplete'}
                  <ArrowRight size={12} />
                </button>
                <p className="font-mono text-[7px] uppercase tracking-[0.12em] text-dim/60">
                  03 exchanges per reality
                </p>
              </div>
            </div>
          </section>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-ink/[0.06] pt-5">
            <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-dim/60">
              Every question leaves a mark on the questioner
            </p>
            <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-dim/50">
              Branch count / 03 · All stable
            </p>
          </div>
        </section>
      </div>
    </main>
  )
}
