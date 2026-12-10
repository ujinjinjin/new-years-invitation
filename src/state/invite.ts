import { create } from 'zustand'

export type Step = 'hero' | 'decline' | 'accept' | 'bag' | 'rooms' | 'hotels' | 'santa' | 'qr'
export type RoomMode = 'separate' | 'shared-rooms' | 'shared-beds'

export const ROOM_MODES: RoomMode[] = ['separate', 'shared-rooms', 'shared-beds']

type InviteState = {
  step: Step
  declineAttempts: number
  bag: string[]
  rooms: RoomMode
  liked: string[]
  santa: boolean | null
  giftHint: string
  go: (step: Step) => void
  addDeclineAttempt: () => number
  addToBag: (id: string) => void
  removeFromBag: (id: string) => void
  cycleRooms: () => void
  toggleLike: (id: string) => void
  setSanta: (v: boolean) => void
  setGiftHint: (v: string) => void
  reset: () => void
}

const initial = {
  step: 'hero' as Step,
  declineAttempts: 0,
  bag: ['ksyusha'],
  rooms: 'separate' as RoomMode,
  liked: [] as string[],
  santa: null as boolean | null,
  giftHint: '',
}

export const useInvite = create<InviteState>((set, get) => ({
  ...initial,
  go: (step) => set({ step }),
  addDeclineAttempt: () => {
    const n = get().declineAttempts + 1
    set({ declineAttempts: n })
    return n
  },
  addToBag: (id) => set((s) => (s.bag.includes(id) ? s : { bag: [...s.bag, id] })),
  removeFromBag: (id) => set((s) => ({ bag: s.bag.filter((b) => b !== id) })),
  cycleRooms: () =>
    set((s) => ({ rooms: ROOM_MODES[(ROOM_MODES.indexOf(s.rooms) + 1) % ROOM_MODES.length] })),
  toggleLike: (id) =>
    set((s) => ({
      liked: s.liked.includes(id) ? s.liked.filter((l) => l !== id) : [...s.liked, id],
    })),
  setSanta: (santa) => set({ santa }),
  setGiftHint: (giftHint) => set({ giftHint }),
  reset: () => set({ ...initial }),
}))
