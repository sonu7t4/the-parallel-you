import { ArchiveIcon, Moon, Plus, SignalMark, Sound, Sun } from './Icons'

export default function Header({
  session,
  phase,
  archiveCount,
  convergenceAvailable,
  audioOn,
  theme,
  onHome,
  onNewRun,
  onArchive,
  onOpenConvergence,
  onToggleAudio,
  onToggleTheme,
}) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-ink/[0.055] bg-void/72 backdrop-blur-xl">
      <div className="mx-auto flex h-[64px] max-w-[1520px] items-center justify-between px-5 md:px-8">
        <button
          type="button"
          onClick={onHome}
          className="group flex items-center gap-3 text-ink"
          title="Return to the surface"
        >
          <SignalMark size={22} className="shrink-0 transition-transform duration-700 group-hover:rotate-[20deg]" />
          <span className="mono text-[9px] tracking-[0.24em] text-ink/90">
            THE PARALLEL <span className="text-muted">YOU</span>
          </span>
        </button>

        <nav className="flex items-center gap-3 sm:gap-5 lg:gap-6" aria-label="Primary">
          {session && (
            <span className="mono hidden text-[8px] tracking-[0.16em] text-dim xl:inline">
              RUN / {session.sessionId.slice(-4)} · 03 BRANCHES
            </span>
          )}

          {convergenceAvailable && (
            <button
              type="button"
              onClick={onOpenConvergence}
              className="group hidden items-center gap-2 border border-amber/30 bg-amber/[0.06] px-2.5 py-1.5 font-mono text-[8px] uppercase tracking-[0.16em] text-amber transition-colors hover:bg-amber/10 sm:flex sm:px-3"
            >
              <span className="pulse-dot !bg-amber after:!border-amber/40" />
              <span className="hidden sm:inline">Final signal</span>
              <span className="sm:hidden">Signal</span>
            </button>
          )}

          {session && phase !== 'landing' && phase !== 'calibrating' && (
            <button type="button" onClick={onNewRun} className="nav-link hidden items-center gap-1.5 md:flex">
              <Plus size={11} />
              New run
            </button>
          )}

          <button type="button" onClick={onArchive} className="nav-link flex items-center gap-2" aria-label="Open saved realities archive">
            <ArchiveIcon size={13} />
            <span className="hidden sm:inline">Archive</span>
            <span className="text-ink/80">[{String(archiveCount).padStart(2, '0')}]</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="nav-link flex items-center gap-2"
            aria-pressed={theme === 'light'}
            aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
            title={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
          >
            {theme === 'light' ? <Sun size={14} /> : <Moon size={14} />}
            <span className="hidden lg:inline">{theme === 'light' ? 'Light' : 'Dark'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleAudio}
            className="nav-link flex items-center gap-2"
            aria-pressed={audioOn}
            aria-label={audioOn ? 'Turn ambient sound off' : 'Turn ambient sound on'}
          >
            <Sound size={14} on={audioOn} />
            <span className="hidden lg:inline">{audioOn ? 'Sound on' : 'Sound off'}</span>
          </button>
        </nav>
      </div>
    </header>
  )
}
