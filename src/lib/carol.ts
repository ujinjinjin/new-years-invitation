// Тихая фоновая рождественская музыка, синтезируется через Web Audio (без аудиофайлов).
// Это не зацикленная запись, а генеративная: мягкий пэд на меняющихся аккордах
// + редкие колокольчики, которые каждый раз выбираются заново. Изредка проскакивает
// знакомый мотив «We Wish You a Merry Christmas» (народная коляда, общественное достояние).

const NOTE_INDEX: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }

function freq(note: string): number {
  const m = /^([A-G])(#|b)?(\d)$/.exec(note)!
  let n = NOTE_INDEX[m[1]]
  if (m[2] === '#') n += 1
  if (m[2] === 'b') n -= 1
  const midi = 12 * (Number(m[3]) + 1) + n
  return 440 * Math.pow(2, (midi - 69) / 12)
}

// Аккорды в соль мажоре с плавным голосоведением: [бас, три голоса пэда]
const CHORDS: Record<string, [string, string[]]> = {
  G: ['G2', ['G3', 'B3', 'D4']],
  Em: ['E2', ['G3', 'B3', 'E4']],
  C: ['C3', ['G3', 'C4', 'E4']],
  Am: ['A2', ['A3', 'C4', 'E4']],
  D: ['D3', ['F#3', 'A3', 'D4']],
}

const PROGRESSIONS: string[][] = [
  ['G', 'Em', 'C', 'D'],
  ['G', 'C', 'Am', 'D'],
  ['G', 'Em', 'Am', 'D'],
  ['G', 'C', 'G', 'D'],
]

const SCALE = ['G4', 'A4', 'B4', 'D5', 'E5', 'F#5', 'G5', 'A5']

// Мотив «We Wish You a Merry Christmas»: [нота, смещение в долях такта]
const MOTIF: [string, number][] = [
  ['D5', 0],
  ['G5', 0.75],
  ['G5', 1.5],
  ['A5', 2],
  ['G5', 2.5],
  ['F#5', 3],
]

const BEAT = 1.15 // секунд на долю: медленно и спокойно
const BAR = 4 * BEAT
const VOLUME = 0.6

let ctx: AudioContext | null = null
let master: GainNode | null = null
let bus: GainNode | null = null
let timer: number | undefined
let playing = false
let muted = false

let nextTime = 0
let barIndex = 0
let progression = PROGRESSIONS[0]
let scaleIdx = 3

const pick = <T>(a: readonly T[]) => a[Math.floor(Math.random() * a.length)]

function pad(c: AudioContext, out: AudioNode, notes: string[], when: number, dur: number) {
  for (const note of notes) {
    const o = c.createOscillator()
    o.type = 'triangle' // богаче обертонами, слышно и на динамике телефона
    o.frequency.value = freq(note)
    o.detune.value = (Math.random() - 0.5) * 8
    const g = c.createGain()
    g.gain.setValueAtTime(0.0001, when)
    g.gain.linearRampToValueAtTime(0.09, when + dur * 0.4)
    g.gain.linearRampToValueAtTime(0.0001, when + dur + 1.2)
    o.connect(g).connect(out)
    o.start(when)
    o.stop(when + dur + 1.3)
  }
}

function bell(c: AudioContext, out: AudioNode, note: string, when: number, vel = 1) {
  const f = freq(note)
  const g = c.createGain()
  g.connect(out)
  g.gain.setValueAtTime(0.0001, when)
  g.gain.exponentialRampToValueAtTime(0.3 * vel, when + 0.03)
  g.gain.exponentialRampToValueAtTime(0.0001, when + 2.6)
  for (const [mult, vol] of [
    [1, 1],
    [2.76, 0.18],
    [5.4, 0.06],
  ] as const) {
    const o = c.createOscillator()
    o.type = 'sine'
    o.frequency.value = f * mult
    const og = c.createGain()
    og.gain.value = vol
    o.connect(og).connect(g)
    o.start(when)
    o.stop(when + 2.7)
  }
}

function scheduleBar(at: number) {
  if (!ctx || !bus || !playing) return
  const pos = barIndex % 4
  if (pos === 0) progression = pick(PROGRESSIONS)
  const name = progression[pos]
  const [bass, voices] = CHORDS[name]

  pad(ctx, bus, voices, at, BAR)
  pad(ctx, bus, [bass], at, BAR) // мягкий бас

  const motifBar = name === 'G' && pos === 0 && barIndex > 0 && Math.random() < 0.35
  if (motifBar) {
    for (const [note, off] of MOTIF) bell(ctx, bus, note, at + off * BEAT, 0.9)
  } else if (Math.random() > 0.2) {
    // 1–4 случайных колокольчика на сетке в полдоли, блуждание по гамме
    const count = 1 + Math.floor(Math.random() * 4)
    const slots = new Set<number>()
    while (slots.size < count) slots.add(Math.floor(Math.random() * 7)) // 0…3.0 доли
    for (const s of [...slots].sort((a, b) => a - b)) {
      scaleIdx = Math.max(0, Math.min(SCALE.length - 1, scaleIdx + pick([-2, -1, -1, 0, 1, 1, 2])))
      bell(ctx, bus, SCALE[scaleIdx], at + (s / 2) * BEAT + 0.4, 0.6 + Math.random() * 0.5)
    }
  }
  barIndex++
}

function resumeIfNeeded() {
  // iOS может перевести контекст в suspended/interrupted (блокировка экрана, звонок, вкладка в фоне)
  if (ctx && playing && ctx.state !== 'running') void ctx.resume()
}

function loop() {
  if (!ctx || !playing) return
  resumeIfNeeded()
  // планируем с запасом, чтобы не было пауз при троттлинге таймеров в фоне
  while (nextTime < ctx.currentTime + BAR * 1.5) {
    scheduleBar(nextTime)
    nextTime += BAR
  }
  timer = window.setTimeout(loop, 1000)
}

/** Нужно вызывать из обработчика пользовательского жеста (требование iOS Safari). */
export function startCarol() {
  if (playing) return
  const AC =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
  if (!AC) return
  ctx = new AC()
  void ctx.resume()

  master = ctx.createGain()
  master.gain.value = muted ? 0 : VOLUME
  master.connect(ctx.destination)

  // «зал»: сухой сигнал + затухающее эхо, чтобы звучало мягко и просторно
  bus = ctx.createGain()
  const delay = ctx.createDelay(1.5)
  delay.delayTime.value = BEAT * 0.75
  const fb = ctx.createGain()
  fb.gain.value = 0.38
  const tone = ctx.createBiquadFilter()
  tone.type = 'lowpass'
  tone.frequency.value = 2600
  bus.connect(master)
  bus.connect(delay)
  delay.connect(tone).connect(fb).connect(delay)
  tone.connect(master)

  playing = true
  document.addEventListener('visibilitychange', resumeIfNeeded)
  window.addEventListener('pointerdown', resumeIfNeeded)
  barIndex = 0
  scaleIdx = 3
  nextTime = ctx.currentTime + 0.15
  loop()
}

export function stopCarol() {
  playing = false
  document.removeEventListener('visibilitychange', resumeIfNeeded)
  window.removeEventListener('pointerdown', resumeIfNeeded)
  window.clearTimeout(timer)
  void ctx?.close()
  ctx = null
  master = null
  bus = null
}

export function setMuted(m: boolean) {
  muted = m
  if (master) master.gain.value = m ? 0 : VOLUME
}

export const isMuted = () => muted
