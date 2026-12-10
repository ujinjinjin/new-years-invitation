import { motion } from 'framer-motion'
import { Fireworks } from '@/components/Fireworks'
import { Screen } from '@/components/Screen'
import { Button } from '@/components/ui/button'
import { useInvite } from '@/state/invite'

export function Accept() {
  const go = useInvite((s) => s.go)
  return (
    <Screen className="items-center justify-center text-center">
      <Fireworks />
      <div className="relative z-30 flex flex-col items-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: [0, 1.3, 1] }}
          transition={{ duration: 0.7 }}
          className="text-7xl"
        >
          🎆
        </motion.div>
        <h2 className="font-script gold-text mt-4 text-[3rem] leading-tight">Ура!</h2>
        <p className="mt-2 max-w-[17rem] text-lg leading-snug">
          Приглашение принято, Ангелочек! 🎄 Это будет самый тёплый Новый год.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">А теперь — небольшой опрос, чтобы всё продумать.</p>
        <Button
          onClick={() => go('bag')}
          className="mt-8 h-14 rounded-2xl bg-primary px-8 text-lg font-semibold text-primary-foreground shadow-lg shadow-primary/40"
        >
          Продолжить 🎁
        </Button>
      </div>
    </Screen>
  )
}
