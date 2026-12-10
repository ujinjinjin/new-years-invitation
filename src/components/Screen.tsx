import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

/** Единая обёртка шага: отступы под гирлянду и safe-area, мягкий переход. */
export function Screen({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -24 }}
      transition={{ duration: 0.35 }}
      className={cn('mx-auto flex min-h-full w-full max-w-md flex-col px-5 pt-20 safe-pb', className)}
    >
      {children}
    </motion.section>
  )
}

export function StepTitle({ emoji, title, hint }: { emoji: string; title: string; hint?: string }) {
  return (
    <header className="mb-5 text-center">
      <div className="mb-1 text-4xl">{emoji}</div>
      <h2 className="font-script gold-text text-[2.1rem] leading-tight">{title}</h2>
      {hint && <p className="mt-1.5 text-[15px] leading-snug text-muted-foreground">{hint}</p>}
    </header>
  )
}
