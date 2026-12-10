import { useState } from 'react'
import { motion } from 'framer-motion'
import { Screen } from '@/components/Screen'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { startCarol } from '@/lib/carol'
import { useInvite } from '@/state/invite'

export function Hero() {
  const go = useInvite((s) => s.go)
  const [confirm, setConfirm] = useState(false)

  const accept = () => {
    startCarol() // обязательно в обработчике жеста — иначе iOS не включит звук
    setConfirm(false)
    go('accept')
  }

  return (
    <Screen className="justify-between text-center">
      <div className="pt-2">
        <motion.div
          initial={{ scale: 0.6, rotate: -10 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 160, damping: 10 }}
          className="text-6xl"
        >
          🎄
        </motion.div>
        <p className="mt-3 text-xs tracking-[0.35em] text-secondary uppercase">Новогоднее приглашение</p>

        <h1 className="font-script gold-text mt-4 text-[2.7rem] leading-[1.05]">
          31 декабря
          <span className="block text-[1.6rem] text-foreground/80" style={{ WebkitTextFillColor: 'initial' }}>
            ✦ &nbsp;по&nbsp; ✦
          </span>
          2 января
        </h1>

        <div className="mx-auto mt-6 max-w-[19rem] rounded-3xl border border-border bg-card/70 px-5 py-4 shadow-xl backdrop-blur">
          <p className="text-[11px] tracking-[0.3em] text-muted-foreground uppercase">Приглашаются</p>
          <p className="font-script mt-1 text-[1.9rem] leading-tight text-foreground">
            Айпери, <span className="text-secondary">aka</span>
            <br />
            Мой Ангелочек 👼
          </p>
        </div>

        <p className="font-heading mx-auto mt-6 max-w-[18rem] text-xl leading-snug italic">
          Я приглашаю тебя встретить Новый год вместе ✨
        </p>
      </div>

      <div className="mt-8 flex flex-col gap-3">
        <Button
          size="lg"
          onClick={accept}
          className="h-14 rounded-2xl bg-primary text-lg font-semibold text-primary-foreground shadow-lg shadow-primary/40"
        >
          Принимаю 🎁
        </Button>
        <Button
          size="lg"
          variant="outline"
          onClick={() => setConfirm(true)}
          className="h-12 rounded-2xl text-base"
        >
          Не принимаю
        </Button>
      </div>

      <Dialog open={confirm} onOpenChange={setConfirm}>
        <DialogContent showCloseButton={false}>
          <DialogHeader>
            <DialogTitle className="font-script text-3xl">Точно?</DialogTitle>
            <DialogDescription className="text-[15px] text-[#3a1a12]/80">
              Ёлка уже стоит, мандарины куплены… Ты уверена?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="m-0 flex-col gap-2 border-0 bg-transparent p-0 sm:flex-col">
            <Button className="h-11 bg-primary text-base text-primary-foreground" onClick={accept}>
              Ой, всё-таки принимаю 🎄
            </Button>
            <Button
              variant="outline"
              className="h-11 border-[#3a1a12]/30 bg-transparent text-base text-[#3a1a12]"
              onClick={() => {
                setConfirm(false)
                go('decline')
              }}
            >
              Точно не принимаю
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Screen>
  )
}
