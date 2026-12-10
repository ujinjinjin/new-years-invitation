import type { RoomMode } from '@/state/invite'

export const GIFT_HINT_MAX = 120

export type Payload = {
  v: 1
  event: 'ny-2026'
  accepted: true
  declined: number
  bag: string[]
  rooms: RoomMode
  liked: string[]
  santa: boolean
  giftHint?: string
}

export function buildPayload(s: {
  declineAttempts: number
  bag: string[]
  rooms: RoomMode
  liked: string[]
  santa: boolean | null
  giftHint: string
}): Payload {
  const hint = s.giftHint.trim().slice(0, GIFT_HINT_MAX)
  const p: Payload = {
    v: 1,
    event: 'ny-2026',
    accepted: true,
    declined: s.declineAttempts,
    bag: s.bag,
    rooms: s.rooms,
    liked: s.liked,
    santa: !!s.santa,
  }
  if (s.santa === false && hint) p.giftHint = hint
  return p
}

export const payloadToString = (p: Payload) => JSON.stringify(p)
