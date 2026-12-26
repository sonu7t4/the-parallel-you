let context = null
let master = null
let stopToken = 0

const SILENCE = 0.0001
const AMBIENT_LEVEL = 0.18

export async function startAmbient() {
  if (typeof window === 'undefined') return
  const AudioContextClass = window.AudioContext || window.webkitAudioContext
  if (!AudioContextClass) {
    throw new Error('Web Audio is not supported in this browser')
  }

  stopToken += 1
  const token = stopToken

  if (!context) {
    context = new AudioContextClass()
    master = context.createGain()
    master.gain.value = SILENCE
    master.connect(context.destination)

    const filter = context.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = 900
    filter.Q.value = 0.6
    filter.connect(master)

    const frequencies = [55, 82.41, 110, 164.81, 220, 329.63]
    const levels = [0.16, 0.1, 0.12, 0.09, 0.08, 0.05]
    const types = ['sine', 'triangle', 'sine', 'triangle', 'sine', 'sine']

    frequencies.forEach((frequency, index) => {
      const oscillator = context.createOscillator()
      oscillator.type = types[index]
      oscillator.frequency.value = frequency
      oscillator.detune.value = index % 2 === 0 ? -4 : 5
      const gain = context.createGain()
      gain.gain.value = levels[index]
      oscillator.connect(gain)
      gain.connect(filter)
      oscillator.start()
    })

    const lfo = context.createOscillator()
    lfo.frequency.value = 0.05
    const lfoGain = context.createGain()
    lfoGain.gain.value = 220
    lfo.connect(lfoGain)
    lfoGain.connect(filter.frequency)
    lfo.start()

    // A soft band-passed noise layer adds air around the drone.
    const buffer = context.createBuffer(1, context.sampleRate * 4, context.sampleRate)
    const data = buffer.getChannelData(0)
    for (let index = 0; index < data.length; index += 1) {
      data[index] = Math.random() * 2 - 1
    }
    const noise = context.createBufferSource()
    noise.buffer = buffer
    noise.loop = true
    const noiseFilter = context.createBiquadFilter()
    noiseFilter.type = 'bandpass'
    noiseFilter.frequency.value = 1100
    noiseFilter.Q.value = 0.9
    const noiseGain = context.createGain()
    noiseGain.gain.value = 0.08
    noise.connect(noiseFilter)
    noiseFilter.connect(noiseGain)
    noiseGain.connect(master)
    noise.start()
  }

  if (context.state === 'suspended') {
    await context.resume()
  }

  if (token !== stopToken) return

  const now = context.currentTime
  master.gain.cancelScheduledValues(now)
  master.gain.setValueAtTime(Math.max(master.gain.value, SILENCE), now)
  master.gain.exponentialRampToValueAtTime(AMBIENT_LEVEL, now + 1.8)
}

export function stopAmbient() {
  if (!context || !master) return
  stopToken += 1
  const token = stopToken
  const now = context.currentTime
  master.gain.cancelScheduledValues(now)
  master.gain.setValueAtTime(Math.max(master.gain.value, SILENCE), now)
  master.gain.exponentialRampToValueAtTime(SILENCE, now + 0.6)

  window.setTimeout(() => {
    if (token === stopToken && context?.state === 'running') {
      context.suspend().catch(() => {})
    }
  }, 800)
}
