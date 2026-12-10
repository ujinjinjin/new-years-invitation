import { ExternalLink, Heart } from 'lucide-react'
import { Screen, StepTitle } from '@/components/Screen'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { HOTELS, type Hotel } from '@/data/hotels'
import { cn } from '@/lib/utils'
import { useInvite } from '@/state/invite'

function Stars({ n }: { n: Hotel['stars'] }) {
  if (n === 0) return <span className="text-xs text-muted-foreground">гостевой дом · без звёзд</span>
  return (
    <span className="text-sm tracking-widest text-secondary" aria-label={`${n} звёзд`}>
      {'★'.repeat(n)}
    </span>
  )
}

function HotelCard({ hotel }: { hotel: Hotel }) {
  const { liked, toggleLike } = useInvite()
  const isLiked = liked.includes(hotel.id)
  return (
    <Card className="gap-3 border border-border bg-card/80 p-4 shadow-lg">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-heading text-lg leading-snug">{hotel.name}</h3>
          <Stars n={hotel.stars} />
        </div>
        <button
          type="button"
          aria-pressed={isLiked}
          aria-label={isLiked ? 'Убрать из избранного' : 'Мне нравится'}
          onClick={() => toggleLike(hotel.id)}
          className="-m-1 flex size-11 shrink-0 items-center justify-center rounded-full active:scale-90"
        >
          <Heart
            className={cn('size-7 transition-all', isLiked ? 'fill-primary text-primary scale-110' : 'text-muted-foreground')}
          />
        </button>
      </div>

      {hotel.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {hotel.tags.map((t) => (
            <Badge key={t} variant="secondary" className="h-6 px-2 text-[12px] font-normal">
              {t}
            </Badge>
          ))}
        </div>
      )}

      <Button
        variant="outline"
        className="h-11 w-full text-[15px]"
        render={<a href={hotel.url} target="_blank" rel="noopener noreferrer" />}
        nativeButton={false}
      >
        Открыть на Ozon <ExternalLink className="size-4" />
      </Button>
    </Card>
  )
}

export function Hotels() {
  const go = useInvite((s) => s.go)
  const liked = useInvite((s) => s.liked.length)
  const main = HOTELS.filter((h) => h.tier === 'main')
  const premium = HOTELS.filter((h) => h.tier === 'premium')

  return (
    <Screen>
      <StepTitle
        emoji="🏨"
        title="Где остановимся?"
        hint="31 декабря — 2 января. Лайкни сердечком всё, что нравится (можно несколько)"
      />
      <p className="mb-3 rounded-xl bg-muted/60 px-3 py-2 text-center text-xs text-muted-foreground">
        💰 = оплачивается отдельно, но входит в бюджет
      </p>

      <div className="flex flex-col gap-3">
        {main.map((h) => (
          <HotelCard key={h.id} hotel={h} />
        ))}
      </div>

      <h3 className="font-script gold-text mt-8 mb-3 text-center text-[1.7rem] leading-tight">
        Подороже, но в рамках бюджета
      </h3>
      <div className="flex flex-col gap-3">
        {premium.map((h) => (
          <HotelCard key={h.id} hotel={h} />
        ))}
      </div>

      <Button
        onClick={() => go('santa')}
        className="mt-8 h-14 rounded-2xl bg-primary text-lg font-semibold text-primary-foreground shadow-lg shadow-primary/40"
      >
        Далее → {liked > 0 && <span className="opacity-80">(❤ {liked})</span>}
      </Button>
    </Screen>
  )
}
