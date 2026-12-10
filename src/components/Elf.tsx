import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

export type Mood = 'happy' | 'angry' | 'sad'

export function Elf({ mood = 'happy', className }: { mood?: Mood; className?: string }) {
  return (
    <svg viewBox="0 0 120 140" className={cn('h-24 w-auto drop-shadow-lg', className)} aria-hidden>
      {/* шапка */}
      <path d="M24 62 C34 34 50 14 84 10 C78 18 76 24 78 30 C92 40 98 52 96 62 Z" fill="#1f9d55" />
      <rect x="22" y="56" width="76" height="13" rx="6.5" fill="#c8102e" />
      <circle cx="85" cy="10" r="7" fill="#ffd54a" stroke="#c99a00" strokeWidth="1.5" />
      {/* уши */}
      <path d="M22 80 L3 68 L20 98 Z" fill="#ffd9b3" />
      <path d="M98 80 L117 68 L100 98 Z" fill="#ffd9b3" />
      {/* лицо */}
      <circle cx="60" cy="90" r="34" fill="#ffe0bd" />
      <circle cx="40" cy="98" r="6" fill="#ff9aa2" opacity="0.55" />
      <circle cx="80" cy="98" r="6" fill="#ff9aa2" opacity="0.55" />
      {/* глаза */}
      <circle cx="48" cy="88" r="4.2" fill="#2b2b2b" />
      <circle cx="72" cy="88" r="4.2" fill="#2b2b2b" />
      {mood === 'angry' ? (
        <>
          <path d="M40 76 L56 82" stroke="#2b2b2b" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M80 76 L64 82" stroke="#2b2b2b" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M48 110 Q60 100 72 110" stroke="#8a2b2b" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        </>
      ) : mood === 'sad' ? (
        <>
          <path d="M42 80 L55 77" stroke="#2b2b2b" strokeWidth="3" strokeLinecap="round" />
          <path d="M78 80 L65 77" stroke="#2b2b2b" strokeWidth="3" strokeLinecap="round" />
          <path d="M50 109 Q60 103 70 109" stroke="#8a2b2b" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d="M42 78 Q48 74 54 78" stroke="#2b2b2b" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M66 78 Q72 74 78 78" stroke="#2b2b2b" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M46 102 Q60 116 74 102" stroke="#8a2b2b" strokeWidth="3.5" fill="#fff" strokeLinecap="round" />
        </>
      )}
      {/* воротник */}
      <path d="M28 124 L44 138 L60 124 L76 138 L92 124 L92 140 L28 140 Z" fill="#c8102e" />
      <path d="M28 124 L44 138 L60 124 L76 138 L92 124" stroke="#fff" strokeWidth="3" fill="none" />
    </svg>
  )
}

/** Эльф с репликой в облачке. `nonce` меняйте, чтобы эльф «подпрыгивал» на каждую реплику. */
export function ElfSays({
  mood = 'happy',
  text,
  nonce,
  className,
}: {
  mood?: Mood
  text: string
  nonce?: number | string
  className?: string
}) {
  return (
    <div className={cn('flex items-end gap-2', className)}>
      <motion.div
        key={nonce}
        initial={{ y: 0, rotate: 0 }}
        animate={{ y: [0, -14, 0], rotate: mood === 'angry' ? [0, -8, 8, -6, 0] : [0, 4, -4, 0] }}
        transition={{ duration: 0.5 }}
        className="shrink-0"
      >
        <Elf mood={mood} />
      </motion.div>
      <motion.div
        key={`b-${nonce}-${text}`}
        initial={{ opacity: 0, scale: 0.85, x: -8 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        className="relative mb-3 rounded-2xl rounded-bl-sm bg-[#fdf6e3] px-3.5 py-2.5 text-[15px] leading-snug font-medium text-[#3a1a12] shadow-lg"
      >
        {text}
      </motion.div>
    </div>
  )
}
