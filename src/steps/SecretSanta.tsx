import { useState } from 'react'
import { motion } from 'framer-motion'
import { Screen, StepTitle } from '@/components/Screen'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { GIFT_HINT_MAX } from '@/lib/payload'
import { useInvite } from '@/state/invite'

export function SecretSanta() {
  const { setSanta, giftHint, setGiftHint, go } = useInvite()
  const [no, setNo] = useState(false)

  return (
    <Screen>
      <StepTitle emoji="🎁" title="Будет ли тайный Санта?" hint="Каждый дарит подарок кому-то одному втайне" />

      {!no ? (
        <div className="mt-2 flex flex-col gap-3">
          <Button
            onClick={() => {
              setSanta(true)
              go('qr')
            }}
            className="h-14 rounded-2xl bg-primary text-lg font-semibold text-primary-foreground shadow-lg shadow-primary/40"
          >
            Да, будет! 🎅
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              setSanta(false)
              setNo(true)
            }}
            className="h-12 rounded-2xl text-base"
          >
            Нет, без Санты
          </Button>
        </div>
      ) : (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-3">
          <div className="rounded-3xl border border-border bg-card/80 p-4 shadow-xl">
            <label htmlFor="hint" className="font-heading text-lg leading-snug">
              Подсказка для Санты: что можно подарить Ксюше? 🎄
            </label>
            <Textarea
              id="hint"
              value={giftHint}
              maxLength={GIFT_HINT_MAX}
              onChange={(e) => setGiftHint(e.target.value)}
              placeholder="Например: она любит чай и тёплые носки"
              className="mt-3 min-h-24"
              style={{ fontSize: 16 }}
            />
            <p className="mt-1 text-right text-xs text-muted-foreground">
              {giftHint.length} / {GIFT_HINT_MAX}
            </p>
          </div>
          <Button
            onClick={() => go('qr')}
            className="h-14 rounded-2xl bg-primary text-lg font-semibold text-primary-foreground shadow-lg shadow-primary/40"
          >
            Готово — показать QR ✨
          </Button>
          <Button variant="ghost" onClick={() => setNo(false)} className="h-11 text-muted-foreground">
            ← Назад
          </Button>
        </motion.div>
      )}
    </Screen>
  )
}
