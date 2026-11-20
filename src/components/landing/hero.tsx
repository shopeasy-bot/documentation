import Image from "next/image"
import Link from "next/link"
import type { ReactNode } from "react"
import { QRCodeSVG } from "qrcode.react"
import { FaBitcoin, FaDiscord, FaEthereum, FaPix, FaStripeS } from "react-icons/fa6"
import { SiLitecoin, SiMastercard, SiTether, SiVisa } from "react-icons/si"
import { cn } from "@/lib/cn"
import { ggsans } from "@/components/discord/font"
import { display } from "./fonts"

/* ---------- Chat de fundo: mensagens reais de uma venda, rolando devagar ---------- */

function BotMsg({ time, children }: { time: string; children: ReactNode }) {
  return (
    <div className="flex gap-3">
      <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-[#1a1f1c]">
        <Image src="/shopeasy.svg" alt="" width={20} height={20} />
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5 text-[13px]">
          <span className="font-semibold text-[#4ade80]">ShopEasy</span>
          <span className="rounded bg-dc-blurple px-1 text-[9px] font-semibold leading-4 text-white">APP</span>
          <span className="text-[11px] text-dc-muted">Hoje às {time}</span>
        </div>
        <div className="mt-1 max-w-sm rounded-md border-l-4 border-[#4ade80] bg-dc-container px-3 py-2.5 text-[13px]">{children}</div>
      </div>
    </div>
  )
}

function DcBtn({ children, tone }: { children: ReactNode; tone: "green" | "grey" | "red" }) {
  return (
    <span
      className={cn(
        "whitespace-nowrap rounded px-2.5 py-1 text-[12px] font-medium text-white",
        tone === "green" && "bg-dc-green",
        tone === "grey" && "bg-dc-grey",
        tone === "red" && "bg-dc-red",
      )}
    >
      {children}
    </span>
  )
}

function Feed() {
  return (
    <div className="flex flex-col gap-6 pb-6">
      <BotMsg time="14:02">
        <p className="font-semibold text-dc-header">Pacote 1.200 moedas</p>
        <p className="text-dc-muted">Entrega na hora, direto no seu privado.</p>
        <div className="mt-2 flex gap-8">
          <span>
            <span className="block font-semibold text-dc-header">Preço</span>R$ 24,90
          </span>
          <span>
            <span className="block font-semibold text-dc-header">Estoque</span>37
          </span>
        </div>
        <div className="mt-3 rounded border border-black/30 bg-dc-darker px-3 py-2 text-dc-muted">Selecione um produto</div>
      </BotMsg>
      <BotMsg time="14:02">
        <p className="font-semibold text-dc-header">Seu carrinho</p>
        <div className="mt-1 flex gap-10">
          <span>
            <span className="block font-semibold text-dc-header">Produto</span>Pacote 1.200 moedas
          </span>
          <span>
            <span className="block font-semibold text-dc-header">Total</span>R$ 24,90
          </span>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          <DcBtn tone="green">Pagar com Pix</DcBtn>
          <DcBtn tone="grey">Aplicar cupom</DcBtn>
          <DcBtn tone="red">Cancelar</DcBtn>
        </div>
      </BotMsg>
      <BotMsg time="14:03">
        <p className="font-semibold text-dc-header">Pagamento via Pix</p>
        <p className="text-dc-muted">Escaneie o QR Code ou use o código copia e cola. Vale por 10 minutos.</p>
        <div className="mt-2 w-fit rounded bg-white p-1.5">
          <QRCodeSVG value="00020126580014br.gov.bcb.pix0136a8f2-shopeasy-exemplo" size={84} />
        </div>
        <p className="mt-2 truncate font-mono text-[11px] text-dc-muted">00020126580014br.gov.bcb.pix0136a8f2c1e</p>
      </BotMsg>
      <BotMsg time="14:04">
        <p className="font-semibold text-dc-header">Pagamento aprovado</p>
        <p className="text-dc-muted">Seu Pacote 1.200 moedas foi enviado no privado.</p>
      </BotMsg>
      <BotMsg time="14:09">
        <p className="font-semibold text-dc-header">VIP Diamante 30 dias</p>
        <p className="text-dc-muted">Cargo VIP liberado assim que o pagamento cair.</p>
        <div className="mt-2 flex gap-8">
          <span>
            <span className="block font-semibold text-dc-header">Preço</span>R$ 19,90
          </span>
          <span>
            <span className="block font-semibold text-dc-header">Estoque</span>Ilimitado
          </span>
        </div>
      </BotMsg>
    </div>
  )
}

function ServerBackdrop() {
  return (
    <div
      aria-hidden
      className={cn(
        ggsans.className,
        "pointer-events-none absolute inset-y-0 right-[-8%] hidden w-[62%] select-none overflow-hidden text-dc-text opacity-55 md:block",
        "[mask-image:linear-gradient(to_right,transparent,black_35%,black_80%,transparent),linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)] [mask-composite:intersect]",
      )}
    >
      <div className="flex h-full -skew-x-6 bg-dc-chat/70">
        <aside className="w-48 shrink-0 bg-dc-container/80 px-3 py-16 text-[13px] text-dc-muted">
          <p className="mb-4 font-semibold text-dc-header">Loja Nebula</p>
          {["informações", "avisos", "avaliações", "loja", "suporte", "sorteios"].map((c) => (
            <p key={c} className={cn("rounded px-2 py-1.5", c === "loja" && "bg-dc-hover text-dc-header")}>
              # {c}
            </p>
          ))}
        </aside>
        <div className="flex-1 overflow-hidden px-5 pt-16">
          <div className="animate-ln-feed">
            <Feed />
            <Feed />
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---------------------------------- Topo ---------------------------------- */

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* "S" gigante, como as faixas de luz da referência */}
      <Image
        src="/shopeasy.svg"
        alt=""
        width={900}
        height={900}
        aria-hidden
        className="pointer-events-none absolute -right-40 top-10 hidden w-[56rem] max-w-none opacity-[0.05] blur-[2px] md:block"
      />
      <ServerBackdrop />

      <div className="relative mx-auto flex max-w-6xl flex-col justify-center px-5 pb-12 pt-28 sm:px-6 md:min-h-[92vh] md:pb-16 md:pt-36">
        <h1 className={cn(display.className, "max-w-3xl text-[2.9rem] font-extrabold leading-[0.98] tracking-[-0.02em] text-white sm:text-6xl lg:text-[5.2rem]")}>
          A loja do seu servidor, vendendo no automático
        </h1>
        <p className="mt-7 max-w-xl text-lg leading-relaxed text-ln-text/80">
          Catálogo, pagamento e entrega num bot só. O cliente compra sem sair do Discord e você fica com cada centavo da venda.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <Link
            href="/invite"
            target="_blank"
            className="flex items-center justify-center gap-2.5 rounded-full bg-ln-green px-7 py-4 font-semibold text-ln-green-ink shadow-[0_0_40px_-8px_rgba(74,222,128,0.7)] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ln-green"
          >
            <FaDiscord className="size-5" />
            Adicionar ao Discord
          </Link>
          <a href="#como-funciona" className="rounded-full border border-white/15 px-7 py-4 text-center font-semibold text-ln-text transition hover:bg-white/5">
            Ver como funciona
          </a>
        </div>
        <p className="mt-6 text-sm text-ln-muted">Grátis para começar. Sem comissão sobre as vendas.</p>

        {/* No celular o chat sai do fundo e vira um card abaixo dos botões */}
        <div
          aria-hidden
          className={cn(
            ggsans.className,
            "relative mt-12 flex h-96 flex-col overflow-hidden rounded-2xl border border-ln-line bg-dc-chat text-dc-text md:hidden",
          )}
        >
          <p className="flex shrink-0 items-center gap-1.5 border-b border-black/30 px-4 py-3 text-sm font-semibold text-dc-header">
            <span className="text-dc-muted">#</span> loja
          </p>
          <div className="min-h-0 flex-1 overflow-hidden px-4 pt-4 [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_75%,transparent)]">
            <div className="animate-ln-feed">
              <Feed />
              <Feed />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* -------------------------------- Números -------------------------------- */

const STATS = [
  { value: "+5.000", label: "lojas ativas no Discord" },
  { value: "+500 mil", label: "vendas processadas" },
  { value: "0%", label: "de comissão por venda" },
  { value: "8+", label: "formas de pagamento" },
]

export function Stats() {
  return (
    <section className="mx-auto max-w-6xl px-5 sm:px-6">
      <dl className="grid grid-cols-2 gap-x-4 gap-y-8 border-y border-ln-line py-10 md:grid-cols-4 md:py-12">
        {STATS.map((s) => (
          <div key={s.label}>
            <dt className="sr-only">{s.label}</dt>
            <dd className={cn(display.className, "text-[2.1rem] font-extrabold tracking-tight text-white sm:text-5xl")}>{s.value}</dd>
            <dd className="mt-1 text-sm text-ln-muted">{s.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

/* --------------------------- Faixa de pagamentos --------------------------- */

const PAYS: { icon: ReactNode; name: string }[] = [
  { icon: <FaPix />, name: "Pix" },
  { icon: <FaStripeS />, name: "Stripe" },
  { icon: <FaBitcoin />, name: "Bitcoin" },
  { icon: <FaEthereum />, name: "Ethereum" },
  { icon: <SiLitecoin />, name: "Litecoin" },
  { icon: <SiTether />, name: "USDT" },
  { icon: <SiVisa />, name: "Visa" },
  { icon: <SiMastercard />, name: "Mastercard" },
]

export function PaymentStrip() {
  return (
    <section className="mx-auto flex max-w-6xl flex-col gap-4 border-b border-ln-line px-5 py-7 sm:flex-row sm:items-center sm:gap-8 sm:px-6 sm:py-8">
      <p className="shrink-0 text-xs leading-snug text-ln-muted sm:w-36">Seu cliente paga do jeito que já está acostumado</p>
      <div className="relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <ul className="flex w-max animate-ln-marquee gap-12 hover:[animation-play-state:paused]">
          {[...PAYS, ...PAYS].map((p, i) => (
            <li key={i} aria-hidden={i >= PAYS.length ? true : undefined} className="flex items-center gap-2.5 font-semibold text-ln-text/70">
              <span className="text-lg">{p.icon}</span>
              {p.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
