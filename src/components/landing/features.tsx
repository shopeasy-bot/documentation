"use client"

import Image from "next/image"
import Link from "next/link"
import { useId, useState, type ReactNode } from "react"
import { QRCodeSVG } from "qrcode.react"
import { FaGooglePlay, FaPix } from "react-icons/fa6"
import { FiBox, FiCheck, FiCreditCard, FiDollarSign, FiDroplet, FiSmartphone, FiTag } from "react-icons/fi"
import { SiTether, SiVisa } from "react-icons/si"
import { cn } from "@/lib/cn"
import { display } from "./fonts"

const brl = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })

function Card({
  icon,
  title,
  text,
  className,
  narrow,
  children,
}: {
  icon: ReactNode
  title: string
  text: ReactNode
  className?: string
  /** Texto só na metade esquerda, para o visual ocupar a direita. */
  narrow?: boolean
  children?: ReactNode
}) {
  return (
    <article className={cn("relative flex flex-col overflow-hidden rounded-3xl border border-ln-line bg-ln-card p-6 sm:p-7", className)}>
      <span className="flex size-10 items-center justify-center rounded-xl border border-ln-green/25 bg-ln-green/10 text-ln-green">{icon}</span>
      <h3 className={cn(display.className, "mt-5 max-w-xs text-[1.4rem] font-bold sm:mt-6 sm:text-2xl leading-tight tracking-tight text-white", narrow && "sm:max-w-[45%]")}>{title}</h3>
      <div className={cn("mt-3 max-w-sm text-[15px] leading-relaxed text-ln-muted", narrow && "sm:max-w-[45%]")}>{text}</div>
      {children}
    </article>
  )
}

/** Papel branco inclinado, como os recortes da referência. */
function Paper({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("rounded-2xl bg-white text-neutral-900 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)]", className)}>{children}</div>
}

/* ---------------------------- Pix + entrega ---------------------------- */

function CartPaper() {
  return (
    <Paper className="mt-10 -mb-14 -rotate-3 p-5 sm:mx-2">
      <p className="flex items-center gap-2 text-sm font-semibold">
        <Image src="/shopeasy.svg" alt="" width={16} height={16} /> Carrinho de lucas
      </p>
      <div className="mt-4 flex items-start gap-3">
        <span className="flex size-10 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
          <FiBox />
        </span>
        <div className="flex-1">
          <p className="font-semibold">Pacote 1.200 moedas</p>
          <p className="text-xs text-neutral-500">Entrega automática</p>
        </div>
        <p className="font-semibold">R$ 24,90</p>
      </div>
      <div className="mt-4 flex justify-between border-t border-neutral-200 pt-3 text-sm">
        <span className="text-neutral-500">Total do pedido</span>
        <span className="font-semibold">R$ 24,90</span>
      </div>
      <div className="mt-4 flex items-center gap-4 rounded-xl border border-neutral-200 p-3">
        <QRCodeSVG value="00020126580014br.gov.bcb.pix0136a8f2-shopeasy-exemplo" size={88} />
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-1.5 font-semibold">
            <FaPix className="text-[#32bcad]" /> Pix
          </p>
          <p className="text-xs text-neutral-500">Abra o app do banco e escaneie o código.</p>
          <p className="mt-2 truncate rounded bg-neutral-100 px-2 py-1 font-mono text-[11px] text-neutral-600">00020126580014br.gov.bcb.pix0136a8f2</p>
        </div>
      </div>
      <p className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-neutral-900 py-3 text-sm font-semibold text-white">
        <FiCheck className="text-ln-green" /> Pagamento confirmado
      </p>
    </Paper>
  )
}

/* ------------------------------- Estoque ------------------------------- */

const STOCK = [
  { name: "1.200 moedas", price: "R$ 24,90", qty: "37 un.", color: "bg-emerald-100 text-emerald-700" },
  { name: "VIP mensal", price: "R$ 14,90", qty: "Ilimitado", color: "bg-indigo-100 text-indigo-600" },
  { name: "Key Steam aleatória", price: "R$ 9,90", qty: "3 un.", color: "bg-amber-100 text-amber-600" },
  { name: "Conta nível 100", price: "R$ 59,90", qty: "Esgotado", color: "bg-rose-100 text-rose-600" },
]

function StockPaper() {
  return (
    <Paper className="relative -mb-12 mt-7 w-full rotate-2 p-3 sm:absolute sm:-right-6 sm:top-20 sm:mb-0 sm:mt-0 sm:w-60">
      {STOCK.map((s) => (
        <div key={s.name} className="flex items-center gap-3 border-b border-neutral-100 px-1 py-2.5 last:border-0">
          <span className={cn("size-7 rounded-md", s.color)} />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{s.name}</p>
            <p className="text-xs text-neutral-500">{s.price}</p>
          </div>
          <span className={cn("rounded-full px-2 py-0.5 text-[11px] font-semibold", s.qty === "Esgotado" ? "bg-rose-50 text-rose-600" : "bg-emerald-50 text-emerald-700")}>
            {s.qty}
          </span>
        </div>
      ))}
    </Paper>
  )
}

/* ---------------------------- Cara da loja ---------------------------- */

const SWATCHES = [
  { name: "Verde", hex: "#4ade80" },
  { name: "Roxo", hex: "#5865f2" },
  { name: "Amarelo", hex: "#fbbf24" },
  { name: "Rosa", hex: "#ec4899" },
]

function ThemeDemo() {
  const [color, setColor] = useState(SWATCHES[0].hex)
  return (
    <div className="mt-5 flex flex-wrap items-end gap-6">
      <div className="flex gap-2.5" role="radiogroup" aria-label="Cor da loja">
        {SWATCHES.map((s) => (
          <button
            key={s.hex}
            type="button"
            role="radio"
            aria-checked={color === s.hex}
            aria-label={s.name}
            onClick={() => setColor(s.hex)}
            className={cn(
              "size-7 rounded-full transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
              color === s.hex && "ring-2 ring-white ring-offset-2 ring-offset-ln-card",
            )}
            style={{ backgroundColor: s.hex }}
          />
        ))}
      </div>
      <div className="w-60 rounded-lg bg-dc-container p-3 text-sm sm:absolute sm:-bottom-4 sm:right-6 sm:rotate-2">
        <div className="border-l-4 pl-3 transition-colors" style={{ borderColor: color }}>
          <p className="flex items-center gap-1.5 text-xs font-semibold text-dc-header">
            <Image src="/shopeasy.svg" alt="" width={12} height={12} /> Loja Nebula
          </p>
          <p className="mt-1 font-semibold text-dc-header">Bem-vindo à loja</p>
          <p className="text-xs text-dc-muted">Escolha um produto no menu abaixo.</p>
          <div className="mt-3 h-8 rounded transition-colors" style={{ backgroundColor: color }} />
        </div>
      </div>
    </div>
  )
}

/* ------------------------------- Cupom ------------------------------- */

function Coupon() {
  return (
    <div className="mt-8 flex -rotate-2 overflow-hidden rounded-xl shadow-[0_20px_40px_-15px_rgba(0,0,0,0.8)]">
      <div className="flex-1 bg-white px-5 py-4 text-neutral-900">
        <p className="text-xs text-neutral-500">Black Friday</p>
        <p className={cn(display.className, "text-3xl font-extrabold")}>20% off</p>
      </div>
      <div className="relative flex items-center border-l-2 border-dashed border-neutral-900/30 bg-ln-green px-5 font-mono text-sm font-bold text-ln-green-ink">
        <span className="absolute -left-2.5 top-1/2 size-4 -translate-y-1/2 rounded-full bg-ln-card" />
        NEBULA20
      </div>
    </div>
  )
}

/* -------------------------- Sem comissão -------------------------- */

function Commission() {
  const id = useId()
  const [revenue, setRevenue] = useState(8000)
  const lost = revenue * 0.05
  return (
    <div className="mt-6 grid items-end gap-8 md:grid-cols-[minmax(0,1fr)_15rem]">
      <div>
        <label htmlFor={id} className="text-sm font-semibold text-white">
          Quanto sua loja vende por mês?
        </label>
        <input
          id={id}
          type="range"
          min={500}
          max={30000}
          step={500}
          value={revenue}
          onChange={(e) => setRevenue(Number(e.target.value))}
          className="mt-4 w-full accent-[#4ade80]"
        />
        <p className="mt-3 text-sm text-ln-muted" aria-live="polite">
          Com uma comissão de 5%, você deixaria <strong className="text-white">{brl(lost)}</strong> por mês na plataforma.
        </p>
      </div>
      <div className="rotate-2 drop-shadow-[0_25px_30px_rgba(0,0,0,0.6)]">
      <div className="rounded-t-2xl bg-white px-5 pb-4 pt-5 font-mono text-[13px] text-neutral-900">
        <p className="text-center">
          <Image src="/shopeasy.svg" alt="" width={20} height={20} className="mx-auto" />
          <span className="mt-1 block font-semibold">Resumo do mês</span>
          <span className="text-neutral-500">Loja Nebula</span>
        </p>
        <div className="mt-4 border-t border-dashed border-neutral-300 pt-3">
          <p className="flex justify-between">
            <span>Vendas</span>
            <span>{brl(revenue)}</span>
          </p>
          <p className="mt-1 flex justify-between">
            <span>Comissão ShopEasy</span>
            <span className="rounded bg-emerald-100 px-1 text-emerald-700">R$ 0,00</span>
          </p>
        </div>
        <p className="mt-3 flex justify-between border-t border-dashed border-neutral-300 pt-3 font-bold">
          <span>Você recebe</span>
          <span>{brl(revenue)}</span>
        </p>
        <p className="mt-3 text-center text-[11px] text-neutral-500">Tarifas do provedor não inclusas</p>
      </div>
      {/* borda serrilhada de cupom fiscal */}
      <div className="h-2 bg-[radial-gradient(circle_at_6px_0,white_6px,transparent_6.5px)] bg-[length:12px_8px] bg-repeat-x" aria-hidden />
      </div>
    </div>
  )
}

/* ------------------------------- Celular ------------------------------- */

const BARS = [38, 52, 44, 61, 57, 74, 92]

function Phone() {
  return (
    <div className="relative -mb-28 ml-auto mr-4 mt-8 w-44 rotate-6 rounded-[2rem] border-[6px] border-neutral-800 bg-white p-4 text-neutral-900 shadow-2xl sm:absolute sm:-bottom-24 sm:right-6 sm:m-0">
      <span className="mx-auto mb-3 block size-2 rounded-full bg-neutral-800" />
      <p className="text-[10px] text-neutral-500">Vendas de hoje</p>
      <p className={cn(display.className, "text-xl font-bold")}>R$ 1.842,30</p>
      <p className="text-[10px] text-neutral-500">74 pedidos</p>
      <div className="mt-3 flex h-16 items-end gap-1.5">
        {BARS.map((h, i) => (
          <span key={i} className={cn("flex-1 rounded-sm", i === BARS.length - 1 ? "bg-emerald-400" : "bg-neutral-900")} style={{ height: `${h}%` }} />
        ))}
      </div>
      <div className="mt-3 space-y-1.5 text-[10px]">
        <p className="flex justify-between border-t border-neutral-100 pt-1.5"><span>lucas</span><span>R$ 24,90</span></p>
        <p className="flex justify-between border-t border-neutral-100 pt-1.5"><span>marina.s</span><span>R$ 14,90</span></p>
        <p className="flex justify-between border-t border-neutral-100 pt-1.5"><span>dudu</span><span>R$ 59,90</span></p>
      </div>
    </div>
  )
}

/* ------------------------- Formas de pagamento ------------------------- */

function Orbit() {
  const tile = "absolute flex size-11 items-center justify-center rounded-xl bg-white text-lg shadow-lg"
  return (
    <div className="pointer-events-none relative -mb-7 mt-6 h-44 sm:absolute sm:bottom-0 sm:right-0 sm:mt-0 sm:h-64 sm:w-72" aria-hidden>
      <span className="absolute bottom-0 right-0 size-64 translate-x-1/4 translate-y-1/4 rounded-full border border-dashed border-white/10" />
      <span className="absolute bottom-0 right-0 size-40 translate-x-1/4 translate-y-1/4 rounded-full border border-dashed border-white/10" />
      <span className={cn(tile, "left-6 top-4 text-[#32bcad]")}><FaPix /></span>
      <span className={cn(tile, "right-4 top-2 text-[#1a1f71]")}><SiVisa className="text-2xl" /></span>
      <span className={cn(tile, "left-20 top-28 text-[#26a17b]")}><SiTether /></span>
      <span className="absolute bottom-14 right-16 flex size-14 items-center justify-center rounded-2xl border border-ln-line bg-ln-bg">
        <Image src="/shopeasy.svg" alt="" width={30} height={30} />
      </span>
    </div>
  )
}

/* -------------------------------- Seção -------------------------------- */

export function Features() {
  return (
    <section id="recursos" className="scroll-mt-28 border-b border-ln-line">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 md:py-24">
        <h2 className={cn(display.className, "max-w-xl text-[2.15rem] font-extrabold leading-[1.02] tracking-[-0.03em] text-white sm:text-5xl")}>
          Tudo o que uma loja precisa, dentro do seu servidor
        </h2>
        <p className="mt-5 max-w-lg text-lg text-ln-muted">
          Catálogo, pagamento, entrega e estoque funcionam juntos. Seu cliente não sai do Discord em nenhum momento.
        </p>

        <div className="mt-10 grid md:mt-14 gap-4 lg:grid-cols-12">
          <Card
            className="lg:col-span-7 lg:row-span-2"
            icon={<FaPix />}
            title="Recebe no Pix. Entrega na mesma hora."
            text="O QR Code é gerado no carrinho, o pagamento é confirmado automaticamente e o produto chega no privado do cliente."
          >
            <CartPaper />
          </Card>
          <Card
            className="min-h-72 lg:col-span-5"
            icon={<FiBox />}
            title="Estoque que se atualiza sozinho."
            narrow
            text="Cada venda dá baixa automática. Produto esgotado sai da vitrine."
          >
            <StockPaper />
          </Card>
          <Card className="min-h-72 lg:col-span-5" icon={<FiDroplet />} title="A cara da sua loja." text="Cores, banners e mensagens do seu jeito. Experimente:">
            <ThemeDemo />
          </Card>

          <Card className="lg:col-span-5" icon={<FiTag />} title="Cupons e promoções." text="Desconto por porcentagem, com limite de uso e valor mínimo de compra.">
            <Coupon />
          </Card>
          <Card
            className="lg:col-span-7"
            icon={<FiDollarSign />}
            title="O valor da venda fica inteiro com você."
            text="O ShopEasy não cobra comissão. Você paga apenas a tarifa do seu provedor de pagamento, quando houver."
          >
            <Commission />
          </Card>

          <Card narrow className="min-h-80 lg:col-span-6" icon={<FiSmartphone />} title="Sua loja no bolso." text="Acompanhe as vendas e receba avisos pelo app Android.">
            <Link
              href="/app"
              className="mt-6 flex w-fit items-center gap-2.5 rounded-xl border border-white/15 bg-black px-4 py-2.5 text-white transition hover:border-white/30"
            >
              <FaGooglePlay className="size-5" />
              <span className="leading-tight">
                <span className="block text-[10px] text-white/70">Em breve no</span>
                <span className="text-sm font-semibold">Google Play</span>
              </span>
            </Link>
            <Phone />
          </Card>
          <Card
            className="min-h-80 lg:col-span-6"
            icon={<FiCreditCard />}
            title="Mais de 8 formas de pagamento."
            narrow
            text="Pix, cartão, cripto e carteira interna, conectados em poucos cliques."
          >
            <Orbit />
          </Card>
        </div>
      </div>
    </section>
  )
}
