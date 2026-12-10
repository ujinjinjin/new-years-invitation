export type BagItem = {
  id: string
  label: string
  emoji: string
  /** Уже лежит в мешке, достать нельзя (эльф не даст) */
  locked?: boolean
  /** Без этого дальше не пустят */
  required?: boolean
}

export const BAG_ITEMS: BagItem[] = [
  { id: 'ksyusha', label: 'Подруга Ксюша', emoji: '👯‍♀️', locked: true },
  { id: 'pool', label: 'Бассейн', emoji: '🏊‍♀️' },
  { id: 'spa', label: 'Спа', emoji: '💆‍♀️' },
  { id: 'bowling', label: 'Боулинг', emoji: '🎳' },
  { id: 'billiards', label: 'Бильярд', emoji: '🎱' },
  { id: 'center', label: 'Близко к центру', emoji: '🏙️' },
  { id: 'forest', label: 'У леса', emoji: '🌲' },
  { id: 'salads', label: 'Салаты', emoji: '🥗' },
  { id: 'pastry', label: 'Выпечка от вашего Мужчины', emoji: '🥧' },
  { id: 'music', label: 'Музыка', emoji: '🎶' },
  { id: 'movies', label: 'Рождественские фильмы', emoji: '🎬' },
  { id: 'man', label: 'Ваш Мужчина', emoji: '🤵', required: true },
  { id: 'cooking', label: 'Совместная готовка', emoji: '👩‍🍳' },
]

export const ITEM_BY_ID = Object.fromEntries(BAG_ITEMS.map((i) => [i.id, i])) as Record<
  string,
  BagItem
>
