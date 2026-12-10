import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ElfSays, type Mood } from '@/components/Elf'
import { Screen, StepTitle } from '@/components/Screen'
import { Button } from '@/components/ui/button'
import { BAG_ITEMS, ITEM_BY_ID, type BagItem } from '@/data/items'
import { cn } from '@/lib/utils'
import { useInvite } from '@/state/invite'

function Chip({
  item,
  onTap,
  inBag,
  nudge,
  shake,
}: {
  item: BagItem
  onTap: () => void
  inBag?: boolean
  nudge?: boolean
  shake?: number
}) {
  return (
    <motion.button
      layout
      layoutId={`chip-${item.id}`}
      type="button"
      onClick={onTap}
      key={shake}
      animate={shake ? { x: [0, -8, 8, -6, 6, 0] } : { x: 0 }}
      whileTap={{ scale: 0.94 }}
      transition={{ layout: { type: 'spring', stiffness: 320, damping: 28 }, duration: 0.4 }}
      className={cn(
        'flex min-h-11 items-center gap-1.5 rounded-full border px-3.5 py-2 text-left text-[15px] leading-tight shadow-md',
        inBag
          ? 'border-[#6b4423] bg-[#fdf6e3] text-[#3a1a12]'
          : 'border-border bg-card text-card-foreground',
        nudge && 'ring-2 ring-secondary ring-offset-2 ring-offset-background',
      )}
    >
      <span className="text-lg">{item.emoji}</span>
      <span>{item.label}</span>
      {item.locked && <span className="text-xs">🔒</span>}
    </motion.button>
  )
}

export function SantaBag() {
  const { bag, addToBag, removeFromBag, go } = useInvite()
  const [say, setSay] = useState<{ mood: Mood; text: string; n: number }>({
    mood: 'happy',
    text: 'Собери свой Новый год! Тапай по тому, что хочешь положить в мешок Санты 🎅',
    n: 0,
  })
  const [shake, setShake] = useState(0)
  const [nudgeMan, setNudgeMan] = useState(false)

  const speak = (mood: Mood, text: string) => setSay((s) => ({ mood, text, n: s.n + 1 }))

  const available = BAG_ITEMS.filter((i) => !bag.includes(i.id))
  const inBag = BAG_ITEMS.filter((i) => bag.includes(i.id))

  const tapBagItem = (item: BagItem) => {
    if (item.locked) {
      setShake((n) => n + 1)
      speak('angry', 'А ну не трогай Ксюшу! Она в мешке по уважительной причине!')
      return
    }
    removeFromBag(item.id)
    speak('happy', `Достал(а) «${item.label}». Передумала? Бывает.`)
  }

  const next = () => {
    if (!bag.includes('man')) {
      setNudgeMan(true)
      speak('angry', 'Стоять! Без «Вашего Мужчины» дальше не пущу. Это не праздник, а недоразумение!')
      return
    }
    go('rooms')
  }

  return (
    <Screen>
      <StepTitle emoji="🎅" title="Собери свой Новый год" hint="Что должно быть в этом празднике?" />

      <div className="flex min-h-[7.5rem] flex-wrap content-start justify-center gap-2">
        <AnimatePresence>
          {available.map((item) => (
            <Chip
              key={item.id}
              item={item}
              nudge={nudgeMan && item.id === 'man'}
              onTap={() => {
                addToBag(item.id)
                if (item.id === 'man') {
                  setNudgeMan(false)
                  speak('happy', 'О, вот это правильный выбор! Без него никак 😉')
                } else speak('happy', `«${item.label}» — в мешок!`)
              }}
            />
          ))}
        </AnimatePresence>
        {available.length === 0 && (
          <p className="py-6 text-sm text-muted-foreground">Всё уже в мешке! Мешок тяжёлый, но Санта справится.</p>
        )}
      </div>

      {/* мешок Санты */}
      <div className="relative mt-6 mb-6">
        <div className="absolute -top-5 left-1/2 z-10 -translate-x-1/2 text-4xl">🎀</div>
        <div className="rounded-t-[1.2rem] rounded-b-[3rem] border-2 border-[#9c6b3d] bg-gradient-to-b from-[#8a5a2b] to-[#5e3a18] px-3 pt-7 pb-6 shadow-2xl">
          <p className="mb-3 text-center text-xs tracking-[0.25em] text-[#f6e0b8] uppercase">Мешок Санты</p>
          <div className="flex flex-wrap justify-center gap-2">
            {inBag.map((item) => (
              <Chip
                key={item.id}
                item={item}
                inBag
                shake={item.locked ? shake : 0}
                onTap={() => tapBagItem(ITEM_BY_ID[item.id])}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="sticky bottom-0 z-20 -mx-5 mt-auto bg-gradient-to-t from-background via-background/95 to-transparent px-5 pt-6">
        <ElfSays className="[&_svg]:h-16" mood={say.mood} text={say.text} nonce={say.n} />
        <Button
          onClick={next}
          className="mt-1 h-14 w-full rounded-2xl bg-primary text-lg font-semibold text-primary-foreground shadow-lg shadow-primary/40"
        >
          Далее →
        </Button>
      </div>
    </Screen>
  )
}
