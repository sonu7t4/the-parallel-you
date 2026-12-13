let context = null
let master = null
let stopToken = 0

export async function startAmbient() {
  if (typeof window === 'undefined') return
  const AudioContextClass = window.AudioContext || window.webkitAudioContext
  if (!AudioContextClass) return

  stopToken += 1
  const token = stopToken

  if (!context) {
    context = new AudioContextClass()
    master = context.createGain()
    master.gain.value = 0.0001
    master.connect(context.destination)

    const filter = context.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = 480
    filter.Q.value = 0.4
    filter.connect(master)

    const frequencies = [55, 82.41, 110, 164.81]
    const levels = [0.22, 0.12, 0.075, 0.025]
    const types = ['sine', 'triangle', 'sine', 'sine']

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
    lfoGain.gain.value = 130
    lfo.connect(lfoGain)
    lfoGain.connect(filter.frequency)
    lfo.start()

    const buffer = context.createBuffer(1, context.sampleRate * 4, context.sampleRate)
    const data = buffer.getChannelData(0)
    let last = 0
    for (let index = 0; index < data.length; index += 1) {
      const white = Math.random() * 2 - 1
      last = (last + 0.02 * white) / 1.02
      data[index] = last * 2.8
    }
    const noise = context.createBufferSource()
    noise.buffer = buffer
    noise.loop = true
    const noiseFilter = context.createBiquadFilter()
    noiseFilter.type = 'bandpass'
    noiseFilter.frequency.value = 760
    noiseFilter.Q.value = 0.5
    const noiseGain = context.createGain()
    noiseGain.gain.value = 0.03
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
  master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), now)
  master.gain.exponentialRampToValueAtTime(0.055, now + 2.6)
}

export function stopAmbient() {
  if (!context || !master) return
  stopToken += 1
  const token = stopToken
  const now = context.currentTime
  master.gain.cancelScheduledValues(now)
  master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), now)
  master.gain.exponentialRampToValueAtTime(0.0001, now + 0.8)

  window.setTimeout(() => {
    if (token === stopToken && context?.state === 'running') {
      context.suspend().catch(() => {})
    }
  }, 1000)
}
