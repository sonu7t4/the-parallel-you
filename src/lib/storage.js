const SESSION_KEY = 'tpy.session.v1'
const ARCHIVE_KEY = 'tpy.archive.v1'
const AUDIO_KEY = 'tpy.audio.v1'
const THEME_KEY = 'tpy.theme.v1'

function safeParse(value, fallback) {
  try {
    return value ? JSON.parse(value) : fallback
  } catch {
    return fallback
  }
}

export function loadSession() {
  if (typeof window === 'undefined') return null
  const session = safeParse(window.localStorage.getItem(SESSION_KEY), null)
  if (!session || session.version !== 1 || !Array.isArray(session.realities)) return null
  return session
}

export function persistSession(session) {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(SESSION_KEY, JSON.stringify(session))
  } catch {
    /* The experiment continues even when storage is full or unavailable. */
  }
}

export function clearSession() {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.removeItem(SESSION_KEY)
  } catch {
    /* no-op */
  }
}

export function loadArchive() {
  if (typeof window === 'undefined') return []
  const archive = safeParse(window.localStorage.getItem(ARCHIVE_KEY), [])
  return Array.isArray(archive) ? archive : []
}

export function persistArchive(items) {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(ARCHIVE_KEY, JSON.stringify(items))
  } catch {
    /* no-op */
  }
}

export function createSnapshot(session, reality) {
  return {
    key: `${session.sessionId}:${reality.letter}`,
    savedAt: Date.now(),
    sessionId: session.sessionId,
    letter: reality.letter,
    id: reality.id,
    codename: reality.codename,
    epithet: reality.epithet,
    role: reality.role,
    location: reality.location,
    branchAge: reality.branchAge,
    accent: reality.accent,
    sigil: reality.sigil,
    quote: reality.quote,
    stats: reality.stats,
    origin: reality.origin,
    coreSignal: reality.coreSignal,
    unlocked: Boolean(session.unlocked[reality.id]),
    situation: session.situation,
    divergence: session.divergence,
    messageCount: (session.chats[reality.id] ?? []).filter((message) => message.from === 'you').length,
    intervention: session.interventions[reality.id] ?? null,
  }
}

export function saveAudioPreference(enabled) {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(AUDIO_KEY, enabled ? 'on' : 'off')
  } catch {
    /* no-op */
  }
}

export function loadAudioPreference() {
  if (typeof window === 'undefined') return false
  try {
    return window.localStorage.getItem(AUDIO_KEY) === 'on'
  } catch {
    return false
  }
}

export function saveThemePreference(theme) {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(THEME_KEY, theme === 'light' ? 'light' : 'dark')
  } catch {
    /* no-op */
  }
}

export function loadThemePreference() {
  if (typeof window === 'undefined') return 'dark'
  try {
    const stored = window.localStorage.getItem(THEME_KEY)
    if (stored === 'light' || stored === 'dark') return stored
  } catch {
    /* fall through to the system preference */
  }
  return window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

export function buildTranscript(session) {
  const divider = '─'.repeat(58)
  const lines = [
    'THE PARALLEL YOU',
    'An identity divergence experiment',
    divider,
    `CURRENT VECTOR: ${session.situation}`,
    `DIVERGENCE: ${session.divergence}`,
    `EXTRACTED: ${new Date().toISOString()}`,
    divider,
    '',
  ]

  session.realities.forEach((reality) => {
    const core = session.unlocked[reality.id]
    const messages = (session.chats[reality.id] ?? []).filter((message) => message.kind !== 'greeting')

    lines.push(`SUBJECT ${reality.letter} — ${reality.codename}`)
    lines.push(reality.role)
    lines.push(`${reality.location} / ${reality.branchAge}`)
    lines.push('')
    lines.push(`"${reality.quote}"`)
    lines.push('')
    lines.push('ORIGIN')
    reality.origin.forEach((paragraph) => lines.push(paragraph))
    lines.push('')
    lines.push('CORE SIGNAL')
    lines.push(core ? reality.coreSignal : '[still encrypted — continue the transmission]')
    lines.push('')

    if (messages.length > 0) {
      lines.push('TRANSMISSION LOG')
      messages.forEach((message) => {
        if (message.from === 'system') return
        lines.push(`${message.from === 'you' ? 'YOU' : reality.codename}: ${message.text}`)
        lines.push('')
      })
    }

    const intervention = session.interventions[reality.id]
    if (intervention) {
      lines.push(`INTERVENTION — ${intervention.toUpperCase()}`)
      lines.push(reality.interventions[intervention]?.outcome ?? '')
      lines.push('')
    }

    lines.push(divider)
    lines.push('')
  })

  lines.push('CONVERGENCE')
  lines.push(
    'Three lives, one evidence trail: the future is not a place you wait to be ready for. It is assembled from ordinary Tuesdays and honest next steps.',
  )
  lines.push('')

  if (session.commitment) {
    lines.push(`YOUR RECORDED NEXT STEP: ${session.commitment}`)
    lines.push('')
  }

  lines.push('The experiment ends here. Your life does not.')
  return lines.join('\n')
}

export function downloadTranscript(session) {
  const text = buildTranscript(session)
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = `parallel-you-${new Date().toISOString().slice(0, 10)}.txt`
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
  URL.revokeObjectURL(url)
}
