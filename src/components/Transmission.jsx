import { useEffect, useRef, useState } from 'react'
import { Check, Lock, Send } from './Icons'
import { formatClock, RESONANCE_TARGET, userMessageCount } from '../lib/engine'

export default function Transmission({ reality, messages, typing, unlocked, onSend }) {
  const [draft, setDraft] = useState('')
  const scrollRef = useRef(null)
  const count = userMessageCount(messages)
  const remaining = Math.max(0, RESONANCE_TARGET - count)

  const asked = new Set(
    messages.filter((message) => message.from === 'you').map((message) => message.text.trim().toLowerCase()),
  )
  const suggestions = reality.suggestions
    .filter((suggestion) => !asked.has(suggestion.trim().toLowerCase()))
    .slice(0, 4)

  useEffect(() => {
    const node = scrollRef.current
    if (!node) return
    node.scrollTo({ top: node.scrollHeight, behavior: 'smooth' })
  }, [messages, typing])

  function submit(event) {
    event.preventDefault()
    const text = draft.trim()
    if (!text || typing) return
    setDraft('')
    onSend(reality.id, text)
  }

  return (
    <div className="transmission" style={{ '--accent': reality.accent }}>
      <div className="transmission-head flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="pulse-dot !h-1.5 !w-1.5" />
          <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-ink/80">
            Direct transmission
          </span>
          <span className="hidden font-mono text-[7px] uppercase tracking-[0.14em] text-dim sm:inline">
            / subject {reality.letter}
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="mono text-[7px] uppercase tracking-[0.14em] text-dim">
            {unlocked ? 'Saturated' : 'Resonance'}
          </span>
          <div className="flex gap-1">
            {[0, 1, 2].map((index) => (
              <span
                key={index}
                className="h-[2px] w-5 transition-colors duration-500"
                style={{
                  backgroundColor:
                    index < Math.min(count, RESONANCE_TARGET)
                      ? reality.accent
                      : 'rgba(241,238,231,0.12)',
                }}
              />
            ))}
          </div>
          <span className="mono tabular-nums text-[8px] text-muted">
            {Math.min(count, RESONANCE_TARGET)}/{RESONANCE_TARGET}
          </span>
        </div>
      </div>

      <div className="chat-scroll" ref={scrollRef} aria-live="polite">
        <div className="space-y-6">
          {messages.map((message) => {
            if (message.from === 'system') {
              return (
                <div className="chat-row" key={message.id}>
                  <div className="chat-system">
                    <div className="flex items-center gap-2">
                      <Check size={12} className="accent" />
                      <p className="font-mono text-[8px] uppercase tracking-[0.18em] accent">
                        Resonance event / core signal decrypted
                      </p>
                    </div>
                    <p className="serif-italic mt-3 text-[21px] leading-[1.35] text-ink sm:text-[23px]">
                      {message.text}
                    </p>
                  </div>
                </div>
              )
            }

            if (message.from === 'you') {
              return (
                <div className="chat-row" key={message.id}>
                  <p className="mb-2 text-right font-mono text-[7px] uppercase tracking-[0.16em] text-dim">
                    You / origin · {formatClock(message.ts)}
                  </p>
                  <div className="chat-you">
                    <p className="whitespace-pre-line text-[13px] leading-[1.7] text-ink/85">
                      {message.text}
                    </p>
                  </div>
                </div>
              )
            }

            return (
              <div className="chat-row" key={message.id}>
                <div className="mb-2 flex items-center gap-2">
                  <span
                    className="h-1 w-1 rounded-full"
                    style={{ backgroundColor: reality.accent }}
                  />
                  <p className="font-mono text-[7px] uppercase tracking-[0.16em] text-dim">
                    {reality.codename} · {formatClock(message.ts)}
                  </p>
                </div>
                <div className="chat-them">
                  <p className="whitespace-pre-line text-[13px] leading-[1.8] text-ink/90">
                    {message.text}
                  </p>
                </div>
              </div>
            )
          })}

          {typing && (
            <div className="chat-row">
              <div className="mb-2 flex items-center gap-2">
                <span
                  className="h-1 w-1 rounded-full"
                  style={{ backgroundColor: reality.accent }}
                />
                <p className="font-mono text-[7px] uppercase tracking-[0.16em] text-dim">
                  Receiving a reply
                </p>
              </div>
              <div className="chat-them flex h-6 items-center gap-1.5">
                <span className="typing-bar" />
                <span className="typing-bar" />
                <span className="typing-bar" />
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="border-t border-white/[0.07] p-3 sm:p-4">
        {!unlocked && (
          <div className="mb-3 flex items-center justify-between gap-3">
            <p className="flex items-center gap-2 font-mono text-[7.5px] uppercase tracking-[0.12em] text-dim">
              <Lock size={10} />
              {remaining > 0
                ? `${remaining} more ${remaining === 1 ? 'exchange' : 'exchanges'} until the core signal`
                : 'Resolving core signal…'}
            </p>
            {typing && (
              <span className="font-mono text-[7px] uppercase tracking-[0.12em] accent/70">
                channel active
              </span>
            )}
          </div>
        )}

        {suggestions.length > 0 && (
          <div className="mb-3">
            <p className="mb-1.5 font-mono text-[7px] uppercase tracking-[0.14em] text-dim/70">
              Ask them
            </p>
            <div className="flex flex-wrap gap-1.5">
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  disabled={typing}
                  onClick={() => onSend(reality.id, suggestion)}
                  className="chip !py-1.5 disabled:opacity-40"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}

        <form onSubmit={submit} className="flex items-center gap-2">
          <div className="flex h-[42px] min-w-0 flex-1 items-center border border-white/10 bg-black/25 px-3 transition-colors focus-within:border-white/25">
            <span className="mr-2 font-mono text-[11px] text-dim">&gt;</span>
            <input
              type="text"
              value={draft}
              onChange={(event) => setDraft(event.target.value.slice(0, 280))}
              disabled={typing}
              placeholder={typing ? 'Wait for the signal to return…' : 'Ask them anything…'}
              className="h-full w-full bg-transparent text-[13px] text-ink outline-none placeholder:text-dim/60 disabled:opacity-50"
              aria-label={`Ask ${reality.codename} a question`}
            />
            {draft.length > 230 && (
              <span className="mono ml-2 text-[7px] text-dim">{draft.length}/280</span>
            )}
          </div>
          <button
            type="submit"
            disabled={typing || !draft.trim()}
            className="flex h-[42px] w-[46px] shrink-0 items-center justify-center text-[#08080a] transition-opacity hover:opacity-85 disabled:opacity-25"
            style={{ backgroundColor: reality.accent }}
            aria-label="Send transmission"
          >
            <Send size={16} />
          </button>
        </form>

        <p className="mt-2.5 font-mono text-[7px] uppercase tracking-[0.12em] text-dim/50">
          This channel is simulated. Your questions are not.
        </p>
      </div>
    </div>
  )
}
