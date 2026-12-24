import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Atmosphere from './components/Atmosphere'
import Header from './components/Header'
import Landing from './components/Landing'
import Calibration from './components/Calibration'
import RealityGrid from './components/RealityGrid'
import Dossier from './components/Dossier'
import ArchiveDrawer from './components/ArchiveDrawer'
import Convergence from './components/Convergence'
import Toast from './components/Toast'
import {
  allResonant,
  createSession,
  getReply,
  makeChatMessage,
  RESONANCE_TARGET,
} from './lib/engine'
import {
  createSnapshot,
  downloadTranscript,
  loadArchive,
  loadSession,
  loadThemePreference,
  persistArchive,
  persistSession,
  saveThemePreference,
} from './lib/storage'
import { startAmbient, stopAmbient } from './lib/audio'

export default function App() {
  const [session, setSession] = useState(() => loadSession())
  const [phase, setPhase] = useState('landing')
  const [activeId, setActiveId] = useState(null)
  const [dossierTab, setDossierTab] = useState('overview')
  const [calibrationInput, setCalibrationInput] = useState(null)
  const [archive, setArchive] = useState(() => loadArchive())
  const [archiveOpen, setArchiveOpen] = useState(false)
  const [convergenceOpen, setConvergenceOpen] = useState(false)
  const [toast, setToast] = useState(null)
  const [pendingReplies, setPendingReplies] = useState({})
  const [audioOn, setAudioOn] = useState(false)
  const [theme, setTheme] = useState(() => loadThemePreference())

  const replyTimers = useRef({})
  const toastTimer = useRef(null)

  const activeReality = session?.realities.find((reality) => reality.id === activeId) ?? null
  const convergenceAvailable = Boolean(session && allResonant(session))

  const savedKeys = useMemo(
    () => new Set(archive.map((item) => item.key)),
    [archive],
  )

  useEffect(() => {
    if (session) persistSession(session)
  }, [session])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'light' ? '#f2eee6' : '#070708')
    saveThemePreference(theme)
  }, [theme])

  useEffect(() => {
    const locked = archiveOpen || convergenceOpen
    document.body.classList.toggle('no-scroll', locked)
    return () => document.body.classList.remove('no-scroll')
  }, [archiveOpen, convergenceOpen])

  useEffect(() => {
    if (!audioOn) return undefined
    let cancelled = false
    startAmbient().catch(() => {
      if (!cancelled) setAudioOn(false)
    })
    return () => {
      cancelled = true
      stopAmbient()
    }
  }, [audioOn])

  useEffect(() => {
    return () => {
      Object.values(replyTimers.current).forEach((timer) => window.clearTimeout(timer))
      window.clearTimeout(toastTimer.current)
    }
  }, [])

  const showToast = useCallback((message) => {
    window.clearTimeout(toastTimer.current)
    setToast({ id: Date.now(), message })
    toastTimer.current = window.setTimeout(() => setToast(null), 3200)
  }, [])

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  const cancelPendingReplies = useCallback(() => {
    Object.values(replyTimers.current).forEach((timer) => window.clearTimeout(timer))
    replyTimers.current = {}
    setPendingReplies({})
  }, [])

  const handleGenerate = useCallback(
    ({ situation, divergence }) => {
      cancelPendingReplies()
      const nextSession = createSession(situation, divergence)
      setSession(nextSession)
      setCalibrationInput({ situation, divergence })
      setPhase('calibrating')
      setActiveId(null)
      setConvergenceOpen(false)
      setArchiveOpen(false)
      scrollTop()
    },
    [cancelPendingReplies],
  )

  const handleCalibrationComplete = useCallback(() => {
    setPhase('grid')
    scrollTop()
  }, [])

  const handleResume = useCallback(() => {
    if (!session) return
    setPhase('grid')
    scrollTop()
  }, [session])

  const handleNewRun = useCallback(() => {
    setPhase('landing')
    setActiveId(null)
    setConvergenceOpen(false)
    scrollTop()
  }, [])

  const handleOpenReality = useCallback((realityId, tab = 'overview') => {
    setActiveId(realityId)
    setDossierTab(tab)
    setPhase('dossier')
    setArchiveOpen(false)
    scrollTop()
  }, [])

  const handleBack = useCallback(() => {
    setPhase('grid')
    setActiveId(null)
    scrollTop()
  }, [])

  const toggleSave = useCallback(
    (reality) => {
      if (!session) return
      const key = `${session.sessionId}:${reality.letter}`
      const exists = archive.some((item) => item.key === key)

      if (exists) {
        const next = archive.filter((item) => item.key !== key)
        setArchive(next)
        persistArchive(next)
        showToast('Reality removed from the archive')
        return
      }

      const next = [createSnapshot(session, reality), ...archive]
      setArchive(next)
      persistArchive(next)
      showToast('Reality saved. It will wait in the archive.')
    },
    [archive, session, showToast],
  )

  const removeFromArchive = useCallback(
    (key) => {
      const next = archive.filter((item) => item.key !== key)
      setArchive(next)
      persistArchive(next)
      showToast('Fragment removed from the archive')
    },
    [archive, showToast],
  )

  const handleSend = useCallback(
    (realityId, text) => {
      if (!session || pendingReplies[realityId]) return
      const reality = session.realities.find((item) => item.id === realityId)
      if (!reality) return

      const prior = session.chats[realityId] ?? []
      const reply = getReply(reality, text, prior, {
        unlocked: Boolean(session.unlocked[realityId]),
      })
      const userMessage = makeChatMessage('you', text)

      setSession((previous) => {
        if (!previous) return previous
        return {
          ...previous,
          chats: {
            ...previous.chats,
            [realityId]: [...(previous.chats[realityId] ?? []), userMessage],
          },
        }
      })
      setPendingReplies((previous) => ({ ...previous, [realityId]: true }))

      window.clearTimeout(replyTimers.current[realityId])
      replyTimers.current[realityId] = window.setTimeout(
        () => {
          setSession((previous) => {
            if (!previous) return previous
            const messages = previous.chats[realityId] ?? []
            const nextMessages = [
              ...messages,
              makeChatMessage('them', reply.text, { category: reply.category }),
            ]
            let nextUnlocked = previous.unlocked

            const userCount = nextMessages.filter((message) => message.from === 'you').length
            if (!previous.unlocked[realityId] && userCount >= RESONANCE_TARGET) {
              nextUnlocked = { ...previous.unlocked, [realityId]: true }
              nextMessages.push(
                makeChatMessage('system', reality.coreSignal, { kind: 'core' }),
              )
            }

            return {
              ...previous,
              chats: { ...previous.chats, [realityId]: nextMessages },
              unlocked: nextUnlocked,
            }
          })
          setPendingReplies((previous) => ({ ...previous, [realityId]: false }))
          delete replyTimers.current[realityId]
        },
        1350 + Math.random() * 950,
      )
    },
    [pendingReplies, session],
  )

  const handleIntervene = useCallback(
    (realityId, choice) => {
      setSession((previous) => {
        if (!previous || previous.interventions[realityId]) return previous
        return {
          ...previous,
          interventions: { ...previous.interventions, [realityId]: choice },
        }
      })
      showToast('Transmission delivered. The branch has shifted.')
    },
    [showToast],
  )

  const openConvergence = useCallback(() => {
    if (!session || !allResonant(session)) return
    setConvergenceOpen(true)
    setArchiveOpen(false)
    setSession((previous) =>
      previous ? { ...previous, finaleSeen: true } : previous,
    )
  }, [session])

  const closeConvergence = useCallback(() => {
    setConvergenceOpen(false)
  }, [])

  const handleCommit = useCallback(
    (text) => {
      setSession((previous) =>
        previous
          ? { ...previous, commitment: text, commitmentAt: Date.now() }
          : previous,
      )
      showToast('Step recorded. The experiment ends; your life continues.')
    },
    [showToast],
  )

  const handleDownload = useCallback(() => {
    if (!session) return
    downloadTranscript(session)
    showToast('Transmission extracted as a text file')
  }, [session, showToast])

  useEffect(() => {
    if (!session || !convergenceAvailable || session.finaleSeen) return undefined
    if (phase === 'landing' || phase === 'calibrating' || convergenceOpen || archiveOpen) {
      return undefined
    }

    const timer = window.setTimeout(() => {
      setConvergenceOpen(true)
      setSession((previous) =>
        previous ? { ...previous, finaleSeen: true } : previous,
      )
    }, 1800)

    return () => window.clearTimeout(timer)
  }, [
    archiveOpen,
    convergenceAvailable,
    convergenceOpen,
    phase,
    session?.finaleSeen,
  ])

  return (
    <>
      <Atmosphere />

      <div className="relative min-h-[100svh]">
        <Header
          session={session}
          phase={phase}
          archiveCount={archive.length}
          convergenceAvailable={convergenceAvailable}
          audioOn={audioOn}
          theme={theme}
          onHome={handleNewRun}
          onNewRun={handleNewRun}
          onArchive={() => setArchiveOpen(true)}
          onOpenConvergence={openConvergence}
          onToggleAudio={() => setAudioOn((value) => !value)}
          onToggleTheme={() => setTheme((value) => (value === 'light' ? 'dark' : 'light'))}
        />

        {phase === 'landing' && (
          <Landing session={session} onGenerate={handleGenerate} onResume={handleResume} />
        )}

        {phase === 'calibrating' && calibrationInput && (
          <Calibration input={calibrationInput} onComplete={handleCalibrationComplete} />
        )}

        {phase === 'grid' && session && (
          <RealityGrid
            session={session}
            savedKeys={savedKeys}
            onOpenReality={handleOpenReality}
            onToggleSave={toggleSave}
            onNewRun={handleNewRun}
            onOpenConvergence={openConvergence}
          />
        )}

        {phase === 'dossier' && session && activeReality && (
          <Dossier
            key={`${activeReality.id}-${dossierTab}`}
            session={session}
            reality={activeReality}
            initialTab={dossierTab}
            saved={savedKeys.has(`${session.sessionId}:${activeReality.letter}`)}
            typing={Boolean(pendingReplies[activeReality.id])}
            onBack={handleBack}
            onNavigate={handleOpenReality}
            onToggleSave={toggleSave}
            onSend={handleSend}
            onIntervene={handleIntervene}
          />
        )}
      </div>

      <ArchiveDrawer
        open={archiveOpen}
        items={archive}
        session={session}
        onClose={() => setArchiveOpen(false)}
        onRemove={removeFromArchive}
        onOpenReality={handleOpenReality}
      />

      <Convergence
        open={convergenceOpen && Boolean(session)}
        session={session}
        onClose={closeConvergence}
        onCommit={handleCommit}
        onDownload={handleDownload}
      />

      <Toast toast={toast} />
    </>
  )
}
