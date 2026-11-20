"use client"

import { QRCodeSVG } from "qrcode.react"
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react"
import { cn } from "@/lib/cn"
import { ggsans } from "@/components/discord/font"

/**
 * Uma venda inteira acontecendo num servidor de exemplo: é o único movimento automático da home.
 * Toca uma vez ao carregar; com "reduzir movimento" já abre no fim.
 */

// Momento (ms) em que cada etapa aparece.
const TIMELINE = [0, 1100, 1900, 3300, 4300, 7000]
const LAST = TIMELINE.length - 1

const GREEN = "#10b981"

export function HeroSale() {
  const [step, setStep] = useState(0)
  const timers = useRef<number[]>([])

  const play = useCallback(() => {
    timers.current.forEach(clearTimeout)
    timers.current = []
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce) {
      setStep(LAST)
      return
    }
    setStep(0)
    TIMELINE.forEach((at, i) => {
      if (i > 0) timers.current.push(window.setTimeout(() => setStep(i), at))
    })
  }, [])

  useEffect(() => {
    play()
    return () => timers.current.forEach(clearTimeout)
  }, [play])

  const cartOpen = step >= 2

  return (
    <figure
      className={cn(
        ggsans.className,
        "relative flex h-[30rem] overflow-hidden rounded-xl bg-dc-chat text-[15px] text-dc-text shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] ring-1 ring-white/10 sm:h-[32rem]",
      )}
      aria-label="Exemplo de uma venda no Discord com o ShopEasy"
    >
      {/* Lista de canais */}
      <aside className="hidden w-52 shrink-0 flex-col bg-dc-container sm:flex">
        <div className="flex h-12 items-center border-b border-black/30 px-4 font-semibold text-dc-header">Pixel Store</div>
        <nav className="flex flex-col gap-0.5 p-2 text-dc-muted">
          <Channel name="anúncios" />
          <Channel name="loja" active={!cartOpen} />
          {cartOpen && <Channel name="carrinho-joao" active className="animate-dc-in" />}
          <Channel name="entregas" unread={step >= LAST} />
          <Channel name="suporte" />
        </nav>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex h-12 shrink-0 items-center gap-2 border-b border-black/30 px-4">
          <span className="text-xl text-dc-muted">#</span>
          <span className="font-semibold text-dc-header">{cartOpen ? "carrinho-joao" : "loja"}</span>
          {step >= LAST && (
            <button
              type="button"
              onClick={play}
              className="ml-auto rounded px-2 py-1 text-xs text-dc-muted hover:bg-dc-hover hover:text-dc-text focus-visible:outline-2 focus-visible:outline-dc-link"
            >
              Ver de novo
            </button>
          )}
        </div>

        {/* Mensagens empilhadas de baixo para cima, como no Discord */}
        <div className="flex min-h-0 flex-1 flex-col justify-end gap-4 overflow-hidden px-4 pb-5" aria-live="polite">
          {!cartOpen && (
            <Msg>
              <Card title="Conta Premium" body="Acesso vitalício, entregue assim que o pagamento cair.">
                <Row>
                  <span className="font-semibold text-dc-header">R$ 19,90</span>
                  <span className="text-dc-muted">34 em estoque</span>
                </Row>
                <Btn pressed={step >= 1} tone="green">Comprar</Btn>
              </Card>
            </Msg>
          )}

          {cartOpen && (
            <>
              <p className="animate-dc-in pl-14 text-sm text-dc-muted">
                <span className="font-medium text-dc-header">joao</span> abriu um carrinho de Conta Premium.
              </p>
              <Msg>
                <Card title="Seu carrinho" body="1 × Conta Premium">
                  <Row>
                    <span className="text-dc-muted">Cupom BEMVINDO</span>
                    <span>−10%</span>
                  </Row>
                  <Row>
                    <span className="font-semibold text-dc-header">Total</span>
                    <span className="font-semibold text-dc-header">R$ 17,91</span>
                  </Row>
                  <Btn pressed={step >= 3} tone="green">Pagar com PIX</Btn>
                </Card>
              </Msg>
            </>
          )}

          {step >= 3 && (
            <Msg>
              <Card title="Pague com PIX" body="Escaneie o código ou use o copia e cola.">
                <div className="flex items-center gap-4">
                  <div className="rounded-md bg-white p-1.5">
                    <QRCodeSVG value="00020126580014BR.GOV.BCB.PIX0136shopeasy-exemplo-nao-pague5204000053039865405" size={68} />
                  </div>
                  <div className="text-sm">
                    {step < LAST ? (
                      <span className="flex items-center gap-2 text-dc-muted">
                        Aguardando pagamento
                        <Dots />
                      </span>
                    ) : (
                      <span className="font-medium text-[#3ba55d]">Pago às 03:12</span>
                    )}
                  </div>
                </div>
              </Card>
            </Msg>
          )}

          {step >= LAST && (
            <Msg>
              <Card title="Pagamento aprovado" body="O produto foi enviado no seu privado." accent={GREEN}>
                <code className="block rounded bg-dc-darker px-2 py-1.5 font-mono text-[13px] text-dc-header">PREM-8F2K-QX91-7LMA</code>
              </Card>
            </Msg>
          )}
        </div>
      </div>
    </figure>
  )
}

function Channel({ name, active, unread, className }: { name: string; active?: boolean; unread?: boolean; className?: string }) {
  return (
    <span
      className={cn(
        "flex items-center gap-1.5 rounded px-2 py-1.5",
        active && "bg-dc-hover text-dc-header",
        unread && "font-semibold text-dc-header",
        className,
      )}
    >
      <span className="text-lg leading-none opacity-70">#</span>
      {name}
      {unread && <span className="ml-auto size-2 rounded-full bg-white" aria-label="nova mensagem" />}
    </span>
  )
}

function Msg({ children }: { children: ReactNode }) {
  return (
    <div className="flex animate-dc-in gap-4">
      <img src="/shopeasy.svg" alt="" className="mt-0.5 size-10 shrink-0 rounded-full" />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <span className="font-semibold text-dc-header">ShopEasy</span>
          <span className="rounded bg-dc-blurple px-1 text-[10px] font-semibold leading-4 text-white">APP</span>
        </div>
        <div className="mt-1">{children}</div>
      </div>
    </div>
  )
}

function Card({ title, body, accent = "#5865f2", children }: { title: string; body: string; accent?: string; children?: ReactNode }) {
  return (
    <div className="relative flex max-w-sm flex-col gap-2 rounded-lg border border-dc-border bg-dc-container py-3 pl-5 pr-4">
      <span className="absolute inset-y-0 left-0 w-1 rounded-l-lg" style={{ backgroundColor: accent }} aria-hidden />
      <span className="font-semibold text-dc-header">{title}</span>
      <span className="-mt-1 text-sm text-dc-muted">{body}</span>
      {children}
    </div>
  )
}

function Row({ children }: { children: ReactNode }) {
  return <div className="flex items-center justify-between gap-3 text-sm">{children}</div>
}

function Btn({ children, pressed, tone }: { children: ReactNode; pressed?: boolean; tone: "green" }) {
  return (
    <span
      className={cn(
        "mt-1 inline-flex h-8 w-fit items-center rounded-lg px-4 text-sm font-medium text-white transition-all duration-200",
        tone === "green" && "bg-dc-green",
        pressed && "scale-95 brightness-125 ring-2 ring-white/40",
      )}
    >
      {children}
    </span>
  )
}

function Dots() {
  return (
    <span className="flex gap-0.5" aria-hidden>
      {[0, 1, 2].map((i) => (
        <span key={i} className="size-1.5 animate-dc-typing rounded-full bg-dc-muted" style={{ animationDelay: `${i * 0.15}s` }} />
      ))}
    </span>
  )
}
