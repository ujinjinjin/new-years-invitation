export type Hotel = {
  id: string
  name: string
  url: string
  /** 0 — без звёзд (гостевой дом) */
  stars: 0 | 4 | 5
  tags: string[]
  tier: 'main' | 'premium'
}

export const HOTELS: Hotel[] = [
  {
    id: 'vnukovo',
    name: 'Внуково Вилладж',
    url: 'https://www.ozon.ru/travel/hotels/product/vnukovo-village-park-hotel-and-spa-1102272841/?Dlts=2&checkIn=2026-12-31&checkOut=2027-01-02&cityOrRegionId=140158000&hotelId=7125712840000&refreshAttempt=1',
    stars: 4,
    tags: ['красиво', 'ресторан 💰', 'бассейн'],
    tier: 'main',
  },
  {
    id: 'kantri',
    name: 'Лесной Кантри Хауз',
    url: 'https://ozon.ru/t/9iAr6T9',
    stars: 4,
    tags: ['у леса', 'кухня', 'ресторан 💰', 'бассейн', 'спа 💰', 'массаж 💰', 'баня', 'завтрак'],
    tier: 'main',
  },
  {
    id: 'astro',
    name: 'Астро Плаза',
    url: 'https://ozon.ru/t/jwNP28p',
    stars: 4,
    tags: [
      'у парка',
      'ресторан 💰',
      'бассейн',
      'спа 💰',
      'массаж 💰',
      'баня',
      'завтрак',
      'боулинг',
      'бильярд',
    ],
    tier: 'main',
  },
  {
    id: 'm33',
    name: 'М.33 ПАРК & СПА',
    url: 'https://ozon.ru/t/nrQLZXE',
    stars: 4,
    tags: ['далеко', 'ресторан 💰', 'бассейн', 'спа 💰', 'массаж 💰', 'баня', 'завтрак'],
    tier: 'main',
  },
  {
    id: 'zhukovka',
    name: 'Гостевой дом Резиденция Жуковка',
    url: 'https://ozon.ru/t/hWI34GE',
    stars: 0,
    tags: ['караоке', 'ресторан 💰', 'бассейн (небольшой)', 'спа', 'массаж 💰', 'баня', 'без питания'],
    tier: 'main',
  },
  {
    id: 'palmira',
    name: 'Palmira Art Hotel',
    url: 'https://ozon.ru/t/qnR8YE6',
    stars: 4,
    tags: [],
    tier: 'premium',
  },
  {
    id: 'mamaison',
    name: 'Mamaison All-Suites Spa Hotel Pokrovka',
    url: 'https://ozon.ru/t/azuVY7F',
    stars: 5,
    tags: [],
    tier: 'premium',
  },
  {
    id: 'benedict',
    name: 'Benedict Отель&СПА',
    url: 'https://ozon.ru/t/p8yZCyV',
    stars: 4,
    tags: [],
    tier: 'premium',
  },
]
