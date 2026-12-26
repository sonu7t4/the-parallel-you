# THE PARALLEL YOU

An interactive science-fiction identity experiment. Describe the life you are living and the decision you didn't make. The engine splits you into three alternate selves and gives you a channel to talk to them.

Built with React, Vite and Tailwind CSS. Everything runs in the browser.

## Run it

```bash
npm install
npm run dev
```

Open the local URL Vite prints.

```bash
npm run build
npm run preview
```

## Themes

The experiment has a dark laboratory theme and a warm light theme. The choice is remembered in `localStorage` and defaults to your browser’s color scheme. Use the header toggle to switch themes.

## What happens

1. **Calibration.** Two coordinates: your current life and the divergence.
2. **Resolution.** The rift selects three stable branches from forty-five authored archetypes, one from each vector: reach, expression and ground.
3. **Dossiers.** Read each alternate self's origin, a day in their life, their ledger of gains and costs, and their timeline.
4. **Transmission.** Ask them anything. Three honest exchanges saturate a channel and decrypt its core signal — something this version of you sees that you might not.
5. **Intervention.** Send one irreversible message back into a branch and change its timeline.
6. **Convergence.** When all three core signals are open, the final transmission assembles the common frequency. Record one step to take in your real life.

Each branch can be saved to the local archive and the full transcript can be downloaded as text.

## Privacy

No backend, no analytics, no accounts. The active session and saved realities live in `localStorage` only. Clearing browser data clears the archive.

## Structure

```
src/
  App.jsx                 orchestration, chat timers, persistence
  components/             landing, calibration, realities, dossiers, chat, archive, finale
  data/                   forty-five authored alternate selves
  lib/engine.js           seeded generation, intent matching, derived state
  lib/storage.js          session/archive persistence and transcript export
  lib/audio.js            optional Web Audio ambience
  index.css               design tokens, atmosphere and component styles
```

The voices, timelines and interventions are fictional. The questions are not.
