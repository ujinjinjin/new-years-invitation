import { useMemo } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { Screen, StepTitle } from '@/components/Screen'
import { Button } from '@/components/ui/button'
import { buildPayload, payloadToString } from '@/lib/payload'
import { useInvite } from '@/state/invite'

export function Qr() {
  const state = useInvite()
  const json = useMemo(
    () => payloadToString(buildPayload(state)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [state.declineAttempts, state.bag, state.rooms, state.liked, state.santa, state.giftHint],
  )

  return (
    <Screen className="items-center text-center">
      <StepTitle emoji="💌" title="Всё готово!" hint="Твой Новый год собран и сохранён в QR-коде" />

      <div className="rounded-3xl bg-white p-4 shadow-2xl shadow-black/40" data-testid="qr">
        <QRCodeSVG value={json} size={264} level="M" marginSize={2} fgColor="#0b2e22" bgColor="#ffffff" />
      </div>

      <p className="font-script gold-text mt-6 max-w-[18rem] text-[1.6rem] leading-snug">
        Поделитесь этим со своим Сантой, дальше он сам разберётся
      </p>

      <details className="mt-5 w-full text-left text-xs text-muted-foreground">
        <summary className="cursor-pointer text-center">Что внутри QR</summary>
        <pre
          data-testid="qr-json"
          className="mt-2 max-h-48 overflow-auto rounded-xl bg-card/70 p-3 break-all whitespace-pre-wrap"
        >
          {JSON.stringify(JSON.parse(json), null, 1)}
        </pre>
      </details>

      <Button variant="ghost" onClick={() => state.reset()} className="mt-4 h-11 text-muted-foreground">
        Начать сначала
      </Button>
    </Screen>
  )
}
