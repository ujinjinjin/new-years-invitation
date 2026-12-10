import { AnimatePresence, motion } from 'framer-motion'
import { Screen, StepTitle } from '@/components/Screen'
import { Button } from '@/components/ui/button'
import { ROOM_MODES, useInvite, type RoomMode } from '@/state/invite'

const GG = 'Айпери + Ксюша'
const MM = 'Камиль + Жуэль'

const TITLES: Record<RoomMode, { title: string; sub: string }> = {
  separate: { title: 'Отдельные номера', sub: 'Девочки в одном номере, мальчики — в другом' },
  'shared-rooms': { title: 'Один номер, отдельные комнаты', sub: 'Общая гостиная, но спим за закрытыми дверями' },
  'shared-beds': { title: 'Один номер, отдельные спальные места', sub: 'Одна большая комната, две кровати' },
}

function Bed({ who }: { who: string }) {
  return (
    <div className="flex flex-1 flex-col items-center rounded-xl bg-[#fdf6e3] px-2 py-3 text-[#3a1a12] shadow">
      <span className="text-3xl">🛏️</span>
      <span className="mt-1 text-center text-[13px] leading-tight font-medium">{who}</span>
    </div>
  )
}

function Diagram({ mode }: { mode: RoomMode }) {
  if (mode === 'separate') {
    return (
      <div className="flex gap-3">
        {[GG, MM].map((who, i) => (
          <div key={who} className="flex flex-1 flex-col gap-1.5 rounded-2xl border-2 border-secondary/70 p-2">
            <span className="text-center text-[11px] tracking-widest text-secondary uppercase">Номер {i + 1}</span>
            <Bed who={who} />
          </div>
        ))}
      </div>
    )
  }
  if (mode === 'shared-rooms') {
    return (
      <div className="rounded-2xl border-2 border-secondary/70 p-2">
        <span className="mb-1.5 block text-center text-[11px] tracking-widest text-secondary uppercase">
          Один номер
        </span>
        <div className="flex items-stretch gap-2">
          <div className="flex flex-1 flex-col gap-1 rounded-xl border border-dashed border-border p-1.5">
            <span className="text-center text-[10px] text-muted-foreground">комната 1 🚪</span>
            <Bed who={GG} />
          </div>
          <div className="flex w-10 items-center justify-center text-2xl">🛋️</div>
          <div className="flex flex-1 flex-col gap-1 rounded-xl border border-dashed border-border p-1.5">
            <span className="text-center text-[10px] text-muted-foreground">🚪 комната 2</span>
            <Bed who={MM} />
          </div>
        </div>
      </div>
    )
  }
  return (
    <div className="rounded-2xl border-2 border-secondary/70 p-2">
      <span className="mb-1.5 block text-center text-[11px] tracking-widest text-secondary uppercase">
        Один номер, одна комната
      </span>
      <div className="flex gap-2 rounded-xl border border-dashed border-border p-1.5">
        <Bed who={GG} />
        <Bed who={MM} />
      </div>
    </div>
  )
}

export function Rooms() {
  const { rooms, cycleRooms, go } = useInvite()
  const idx = ROOM_MODES.indexOf(rooms)
  const t = TITLES[rooms]

  return (
    <Screen>
      <StepTitle emoji="🛏️" title="Где будем спать?" hint="Тапни по карточке, чтобы переключить вариант" />

      <button
        type="button"
        onClick={cycleRooms}
        className="rounded-3xl border border-border bg-card/80 p-4 text-left shadow-xl active:scale-[0.99]"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={rooms}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.22 }}
          >
            <Diagram mode={rooms} />
            <h3 className="font-heading mt-4 text-center text-xl leading-snug">{t.title}</h3>
            <p className="mt-1 text-center text-sm text-muted-foreground">{t.sub}</p>
          </motion.div>
        </AnimatePresence>
        <div className="mt-4 flex items-center justify-center gap-2">
          {ROOM_MODES.map((m, i) => (
            <span
              key={m}
              className={`h-2 rounded-full transition-all ${i === idx ? 'w-6 bg-secondary' : 'w-2 bg-muted-foreground/40'}`}
            />
          ))}
        </div>
        <p className="mt-2 text-center text-xs text-muted-foreground">
          {idx + 1} из {ROOM_MODES.length} · тап — следующий вариант
        </p>
      </button>

      <Button
        onClick={() => go('hotels')}
        className="mt-8 h-14 rounded-2xl bg-primary text-lg font-semibold text-primary-foreground shadow-lg shadow-primary/40"
      >
        Далее →
      </Button>
    </Screen>
  )
}
