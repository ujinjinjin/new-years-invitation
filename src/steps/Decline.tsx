import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ElfSays, type Mood } from '@/components/Elf'
import { Screen } from '@/components/Screen'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { startCarol } from '@/lib/carol'
import { useInvite } from '@/state/invite'

const MAX = 5

const CHASE_LINES: { mood: Mood; text: string }[] = [
  { mood: 'angry', text: 'Эй! Куда тычешь?! Не пущу!' },
  { mood: 'angry', text: 'Бдыщ! Мимо! Я тут охраняю приглашение.' },
  { mood: 'angry', text: 'Я маленький, но быстрый. Попробуй ещё!' },
  { mood: 'sad', text: 'Ну пожалуйста… Нажми «Принимаю», а?' },
  { mood: 'sad', text: 'Ладно-ладно, сдаюсь… Но у меня есть условие.' },
]

const WRONG_LINES = [
  'Неверно. Подумай ещё.',
  'Опять неверно. Даже калькулятор бы вздохнул.',
  'Неверно! Но ты близко (нет).',
  'Эльф проверил по учебнику Демидовича: неверно.',
  'Неверно. Правильный ответ — «Принимаю» 🎁',
]

export function Decline() {
  const { go, addDeclineAttempt } = useInvite()
  const [phase, setPhase] = useState<'chase' | 'integral'>('chase')
  const [attempts, setAttempts] = useState(0)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const area = useRef<HTMLDivElement>(null)
  const btn = useRef<HTMLButtonElement>(null)

  const [answer, setAnswer] = useState('')
  const [wrong, setWrong] = useState(0)

  const accept = () => {
    startCarol()
    go('accept')
  }

  /** Считаем попытку на pointerdown: кнопка успевает убежать до того, как палец «нажмёт». */
  const dodge = (e: React.PointerEvent) => {
    e.preventDefault()
    const a = area.current!.getBoundingClientRect()
    const b = btn.current!.getBoundingClientRect()
    const maxX = a.width - b.width
    const maxY = a.height - b.height
    let nx = pos.x
    let ny = pos.y
    for (let i = 0; i < 12; i++) {
      nx = Math.random() * maxX
      ny = Math.random() * maxY
      if (Math.hypot(nx - pos.x, ny - pos.y) > 110) break
    }
    setPos({ x: nx, y: ny })
    const n = attempts + 1
    setAttempts(n)
    addDeclineAttempt()
    if (n >= MAX) setTimeout(() => setPhase('integral'), 1700)
  }

  if (phase === 'integral') {
    return (
      <Screen>
        <ElfSays
          mood="happy"
          nonce={wrong}
          text={
            wrong === 0
              ? 'Хочешь отказаться — реши интеграл. Всё по-честному!'
              : WRONG_LINES[(wrong - 1) % WRONG_LINES.length]
          }
        />
        <div className="mt-4 rounded-3xl border border-border bg-card/80 p-5 text-center shadow-xl">
          <p className="text-xs tracking-[0.25em] text-muted-foreground uppercase">Задача со звёздочкой ⭐</p>
          <div className="my-5 flex items-center justify-center gap-2 font-serif text-secondary">
            <div className="relative h-16 w-12 text-[4rem] leading-none">
              <span className="absolute inset-0 flex items-center justify-center">∫</span>
              <span className="absolute top-0 right-0 text-sm">π</span>
              <span className="absolute right-1 bottom-0 text-sm">0</span>
            </div>
            <div className="flex flex-col items-center text-xl">
              <span className="border-b border-current px-2 pb-1">x · sin x</span>
              <span className="pt-1">1 + cos² x</span>
            </div>
            <span className="text-xl italic">dx = ?</span>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              setWrong((w) => w + 1)
              setAnswer('')
            }}
            className="flex flex-col gap-3"
          >
            <Input
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Твой ответ"
              inputMode="text"
              className="h-12 text-center text-base"
              style={{ fontSize: 16 }}
            />
            <Button type="submit" className="h-12 bg-secondary text-base font-semibold text-secondary-foreground">
              Проверить
            </Button>
          </form>
          {wrong > 0 && (
            <motion.p
              key={wrong}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-3 text-sm text-destructive"
            >
              ✗ Неверно (попыток: {wrong})
            </motion.p>
          )}
        </div>
        <Button
          onClick={accept}
          className="mt-5 h-14 rounded-2xl bg-primary text-lg font-semibold text-primary-foreground shadow-lg shadow-primary/40"
        >
          Ладно, принимаю 🎁
        </Button>
      </Screen>
    )
  }

  const line = CHASE_LINES[Math.max(0, Math.min(attempts, MAX) - 1)]
  return (
    <Screen>
      <ElfSays
        mood={attempts === 0 ? 'angry' : line.mood}
        nonce={attempts}
        text={attempts === 0 ? 'Стоять! Я — эльф-охранник. Так просто отказаться не получится 😤' : line.text}
      />
      <p className="mt-2 text-center text-sm text-muted-foreground">
        Попытки отказаться: {Math.min(attempts, MAX)} / {MAX}
      </p>

      <div
        ref={area}
        className="relative mt-4 h-72 w-full touch-none overflow-hidden rounded-3xl border border-dashed border-border bg-card/40"
      >
        <motion.button
          ref={btn}
          type="button"
          onPointerDown={dodge}
          onClick={(e) => e.preventDefault()}
          animate={{ x: pos.x, y: pos.y }}
          transition={{ type: 'spring', stiffness: 520, damping: 22 }}
          className="touch-none-all absolute top-0 left-0 h-12 rounded-2xl border border-border bg-background px-5 text-base font-medium"
        >
          Не принимаю
        </motion.button>
      </div>

      <Button
        onClick={accept}
        className="mt-5 h-14 rounded-2xl bg-primary text-lg font-semibold text-primary-foreground shadow-lg shadow-primary/40"
      >
        Принимаю 🎁
      </Button>
    </Screen>
  )
}
