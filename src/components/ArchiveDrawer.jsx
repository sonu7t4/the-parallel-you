import { useEffect, useRef, useState } from 'react'
import { Bookmark, Check, Close, Copy, Lock } from './Icons'
import Sigil from './Sigil'
import StatBar, { FULL_STATS, STAT_LABELS } from './StatBar'
import { formatDate } from '../lib/engine'

function copyText(text) {
  if (navigator.clipboard?.writeText) return navigator.clipboard.writeText(text)
  const area = document.createElement('textarea')
  area.value = text
  area.style.position = 'fixed'
  area.style.opacity = '0'
  document.body.appendChild(area)
  area.select()
  document.execCommand('copy')
  area.remove()
  return Promise.resolve()
}

export default function ArchiveDrawer({ open, items, session, onClose, onRemove, onOpenReality }) {
  const [expandedKey, setExpandedKey] = useState(null)
  const [copiedKey, setCopiedKey] = useState(null)
  const [confirmKey, setConfirmKey] = useState(null)
  const copyTimer = useRef(null)

  useEffect(() => {
    if (!open) return
    function onKeyDown(event) {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  useEffect(() => {
    if (!open) {
      setExpandedKey(null)
      setCopiedKey(null)
      setConfirmKey(null)
    }
  }, [open])

  useEffect(() => () => window.clearTimeout(copyTimer.current), [])

  if (!open) return null

  function handleCopy(item) {
    const text = [
      `${item.codename} — THE PARALLEL YOU`,
      `"${item.quote}"`,
      '',
      item.origin?.join('\n\n') ?? '',
      '',
      'CORE SIGNAL',
      item.unlocked ? item.coreSignal : '[still encrypted in this archive]',
      '',
      `Saved ${formatDate(item.savedAt)} · Run ${item.sessionId?.slice(-4) ?? 'unknown'}`,
    ].join('\n')

    copyText(text)
      .then(() => {
        setCopiedKey(item.key)
        window.clearTimeout(copyTimer.current)
        copyTimer.current = window.setTimeout(() => setCopiedKey(null), 2200)
      })
      .catch(() => {})
  }

  return (
    <div
      className="overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <aside
        className="drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="archive-title"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/[0.08] bg-[#0a0a0c]/95 px-5 py-4 backdrop-blur-xl">
          <div>
            <p className="eyebrow !text-[8px] text-dim">The archive / local vault</p>
            <h2 id="archive-title" className="serif mt-1 text-[26px] leading-none text-ink">
              Saved <span className="serif-italic text-bone">realities.</span>
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center border border-white/[0.12] text-muted transition-colors hover:border-white/25 hover:text-ink"
            aria-label="Close archive"
            autoFocus
          >
            <Close size={15} />
          </button>
        </div>

        <div className="px-5 py-5">
          <p className="max-w-sm text-[11px] leading-[1.75] text-muted">
            Versions you decided were worth keeping. They live only in this browser — no
            account, no cloud, no one else&apos;s eyes.
          </p>

          <div className="mt-4 flex items-center justify-between border-y border-white/[0.06] py-2.5">
            <span className="mono text-[7px] uppercase tracking-[0.14em] text-dim">
              {String(items.length).padStart(2, '0')} fragments stored
            </span>
            <span className="mono text-[7px] uppercase tracking-[0.14em] text-dim/50">
              Browser / localStorage
            </span>
          </div>

          {items.length === 0 ? (
            <div className="mt-8 border border-dashed border-white/[0.1] px-6 py-12 text-center">
              <p className="serif-italic text-[46px] leading-none text-white/[0.12]">00</p>
              <p className="mt-4 font-mono text-[8px] uppercase tracking-[0.18em] text-muted">
                No realities saved
              </p>
              <p className="mx-auto mt-3 max-w-[230px] text-[11px] leading-[1.7] text-dim">
                When a version of you says something you want to keep, use the bookmark.
                They will wait here.
              </p>
            </div>
          ) : (
            <div className="mt-5 space-y-3">
              {items.map((item) => {
                const expanded = expandedKey === item.key
                const current = session?.sessionId === item.sessionId

                return (
                  <article
                    key={item.key}
                    className="relative overflow-hidden border border-white/[0.09] bg-white/[0.018]"
                    style={{ '--accent': item.accent }}
                  >
                    <span
                      className="absolute left-0 top-0 h-full w-[2px] opacity-70"
                      style={{ backgroundColor: item.accent }}
                    />
                    <div className="p-4 pl-5">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="mono text-[7px] uppercase tracking-[0.15em] accent">
                              Subject {item.letter}
                            </span>
                            <span className="h-[2px] w-[2px] rounded-full bg-white/25" />
                            <span className="mono text-[7px] uppercase tracking-[0.12em] text-dim">
                              {formatDate(item.savedAt)}
                            </span>
                          </div>
                          <h3 className="mt-2 text-[18px] font-medium uppercase leading-none tracking-[-0.03em] text-ink">
                            {item.codename}
                          </h3>
                        </div>
                        <Sigil
                          variant={item.sigil}
                          accent={item.accent}
                          className="h-12 w-12 shrink-0 opacity-80"
                          spin={false}
                        />
                      </div>

                      <p className="serif-italic mt-3 text-[15px] leading-[1.35] text-ink/80">
                        &ldquo;{item.quote}&rdquo;
                      </p>

                      <div className="mono mt-3 flex flex-wrap gap-x-2.5 gap-y-1 text-[7px] uppercase tracking-[0.1em] text-dim">
                        <span>{item.location}</span>
                        <span className="text-white/20">/</span>
                        <span>{item.branchAge}</span>
                        <span className="text-white/20">/</span>
                        <span>{current ? 'Active run' : `Run ${item.sessionId?.slice(-4) ?? '—'}`}</span>
                      </div>

                      {expanded && (
                        <div className="anim-message mt-4 border-t border-white/[0.07] pt-4">
                          <p className="font-mono text-[7px] uppercase tracking-[0.14em] text-dim">
                            Divergence trigger
                          </p>
                          <p className="mt-1.5 text-[11px] leading-relaxed text-muted">
                            &ldquo;{item.divergence}&rdquo;
                          </p>

                          <div className="mt-4 space-y-2.5">
                            {FULL_STATS.map((key) => (
                              <StatBar
                                key={key}
                                label={STAT_LABELS[key]}
                                value={item.stats[key]}
                                compact
                              />
                            ))}
                          </div>

                          <div className="mt-4 border-t border-white/[0.07] pt-3">
                            {item.unlocked ? (
                              <>
                                <div className="flex items-center gap-1.5">
                                  <Check size={11} className="accent" />
                                  <p className="font-mono text-[7px] uppercase tracking-[0.13em] text-dim">
                                    Core signal
                                  </p>
                                </div>
                                <p className="serif-italic mt-2 text-[16px] leading-[1.45] text-ink/85">
                                  {item.coreSignal}
                                </p>
                              </>
                            ) : (
                              <div className="flex items-center gap-2 text-dim">
                                <Lock size={11} />
                                <p className="font-mono text-[7px] uppercase tracking-[0.12em]">
                                  Core signal remained encrypted in this fragment
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                      )}

                      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/[0.07] pt-3">
                        <button
                          type="button"
                          onClick={() => setExpandedKey(expanded ? null : item.key)}
                          className="font-mono text-[7.5px] uppercase tracking-[0.12em] text-dim transition-colors hover:text-ink"
                        >
                          {expanded ? 'Close fragment' : 'Read fragment'}
                        </button>
                        {current && (
                          <button
                            type="button"
                            onClick={() => onOpenReality(item.id, 'overview')}
                            className="font-mono text-[7.5px] uppercase tracking-[0.12em] text-dim transition-colors hover:text-ink"
                          >
                            Revisit
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => handleCopy(item)}
                          className="flex items-center gap-1.5 font-mono text-[7.5px] uppercase tracking-[0.12em] text-dim transition-colors hover:text-ink"
                        >
                          {copiedKey === item.key ? <Check size={10} /> : <Copy size={10} />}
                          {copiedKey === item.key ? 'Copied' : 'Copy'}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            if (confirmKey === item.key) {
                              onRemove(item.key)
                              setConfirmKey(null)
                            } else {
                              setConfirmKey(item.key)
                            }
                          }}
                          className={`ml-auto font-mono text-[7.5px] uppercase tracking-[0.12em] transition-colors ${
                            confirmKey === item.key
                              ? 'text-[#ef7e76]'
                              : 'text-dim hover:text-[#ef7e76]/80'
                          }`}
                        >
                          {confirmKey === item.key ? 'Confirm remove' : 'Remove'}
                        </button>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          )}
        </div>

        <div className="sticky bottom-0 border-t border-white/[0.07] bg-[#0a0a0c]/95 px-5 py-3 backdrop-blur-xl">
          <p className="flex items-center gap-2 font-mono text-[7px] uppercase tracking-[0.13em] text-dim/60">
            <Bookmark size={10} />
            The archive is held in localStorage · clearing browser data clears the vault
          </p>
        </div>
      </aside>
    </div>
  )
}
