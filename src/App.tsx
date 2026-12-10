import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Garland } from '@/components/Garland'
import { Snow } from '@/components/Snow'
import { isMuted, setMuted } from '@/lib/carol'
import { useInvite, type Step } from '@/state/invite'
import { Accept } from '@/steps/Accept'
import { Decline } from '@/steps/Decline'
import { Hero } from '@/steps/Hero'
import { Hotels } from '@/steps/Hotels'
import { Qr } from '@/steps/Qr'
import { Rooms } from '@/steps/Rooms'
import { SantaBag } from '@/steps/SantaBag'
import { SecretSanta } from '@/steps/SecretSanta'

const SURVEY: Step[] = ['bag', 'rooms', 'hotels', 'santa', 'qr']

export default function App() {
  const step = useInvite((s) => s.step)
  const carolOn = useInvite((s) => s.step !== 'hero' && s.step !== 'decline')
  const [muted, setM] = useState(isMuted())
  const idx = SURVEY.indexOf(step)

  return (
    <div className="bg-xmas fixed inset-0 overflow-hidden">
      <Snow />
      <Garland />

      {idx >= 0 && (
        <div className="fixed inset-x-0 top-14 z-30 mx-auto h-1 w-40 overflow-hidden rounded-full bg-white/15" style={{ marginTop: 'env(safe-area-inset-top)' }}>
          <div className="h-full rounded-full bg-secondary transition-all" style={{ width: `${((idx + 1) / SURVEY.length) * 100}%` }} />
        </div>
      )}

      {carolOn && (
        <button
          type="button"
          aria-label={muted ? 'Включить музыку' : 'Выключить музыку'}
          onClick={() => {
            setMuted(!muted)
            setM(!muted)
          }}
          className="fixed right-3 z-40 flex size-11 items-center justify-center rounded-full bg-card/80 text-xl shadow-lg backdrop-blur"
          style={{ top: 'calc(env(safe-area-inset-top) + 3.6rem)' }}
        >
          {muted ? '🔇' : '🔊'}
        </button>
      )}

      <main className="relative z-10 h-full overflow-y-auto overscroll-contain">
        <AnimatePresence mode="wait">
          <div key={step} className="min-h-full">
            {step === 'hero' && <Hero />}
            {step === 'decline' && <Decline />}
            {step === 'accept' && <Accept />}
            {step === 'bag' && <SantaBag />}
            {step === 'rooms' && <Rooms />}
            {step === 'hotels' && <Hotels />}
            {step === 'santa' && <SecretSanta />}
            {step === 'qr' && <Qr />}
          </div>
        </AnimatePresence>
      </main>
    </div>
  )
}
