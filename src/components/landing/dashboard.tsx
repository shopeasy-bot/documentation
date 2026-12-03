"use client"

import Image from "next/image"
import Link from "next/link"
import { useState, type ReactNode } from "react"
import { FiArrowUpRight, FiBell, FiBookOpen, FiRefreshCw, FiSmartphone, FiUsers } from "react-icons/fi"
import { cn } from "@/lib/cn"
import { display } from "./fonts"

const DASHBOARD_URL = (process.env.NEXT_PUBLIC_DASHBOARD_URL || "https://dash.shopeasy.site").replace(/\/+$/, "")

/** Prints reais da dashboard (os mesmos do guia em /docs/dashboard). */
const SCREENS = [
  { id: "visao-geral", label: "Visão geral", src: "/images/dashboard/visao-geral.png", alt: "Visão geral da loja: receita, vendas, ticket médio e gráfico de desempenho" },
  { id: "produtos", label: "Produtos", src: "/images/dashboard/produtos.png", alt: "Lista de produtos com preço, estoque e situação" },
  { id: "vendas", label: "Vendas", src: "/images/dashboard/vendas.png", alt: "Histórico de vendas com cliente, valor e status do pagamento" },
  { id: "pagamentos", label: "Pagamentos", src: "/images/dashboard/pagamentos.png", alt: "Formas de pagamento conectadas à loja" },
  { id: "personalizacao", label: "Personalização", src: "/images/dashboard/personalizacao.png", alt: "Cores, banners e mensagens da loja" },
] as const

const POINTS: { icon: ReactNode; title: string; text: string }[] = [
  { icon: <FiRefreshCw />, title: "Junto com o bot", text: "O que você muda aqui vale na hora no Discord, e o contrário também." },
  { icon: <FiBell />, title: "Aviso a cada venda", text: "Alerta no navegador ou no celular quando um pagamento é aprovado." },
  { icon: <FiUsers />, title: "Equipe com permissões", text: "Cada pessoa vê só o que pode mexer: produtos, vendas ou tudo." },
  { icon: <FiSmartphone />, title: "Instala como app", text: "Abre no celular como um aplicativo, sem passar pela loja de apps." },
]

export function Dashboard() {
  const [screen, setScreen] = useState<(typeof SCREENS)[number]["id"]>("visao-geral")
  const current = SCREENS.find((s) => s.id === screen) ?? SCREENS[0]

  return (
    <section id="dashboard" className="scroll-mt-28 overflow-hidden border-b border-ln-line">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 md:py-24">
        <span className="inline-flex items-center gap-2 rounded-full border border-ln-green/25 bg-ln-green/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-ln-green">
          Dashboard
          <span className="rounded-full bg-ln-green px-1.5 py-px text-[10px] text-ln-green-ink">Beta</span>
        </span>
        <h2 className={cn(display.className, "mt-5 max-w-2xl text-[2.15rem] font-extrabold leading-[1.02] tracking-[-0.03em] text-white sm:text-5xl")}>
          Sua loja também
          <br />
          pelo navegador
        </h2>
        <p className="mt-5 max-w-xl text-lg text-ln-muted">
          Cadastre produtos, acompanhe as vendas e configure pagamentos numa tela grande, com tudo o que o bot faz. Entre com a sua
          conta do Discord.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href={DASHBOARD_URL}
            target="_blank"
            rel="noopener"
            className="flex items-center justify-center gap-2 rounded-full bg-ln-green px-6 py-3.5 font-semibold text-ln-green-ink shadow-[0_0_40px_-8px_rgba(74,222,128,0.7)] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ln-green"
          >
            Abrir a dashboard
            <FiArrowUpRight />
          </a>
          <Link
            href="/docs/dashboard"
            className="flex items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-3.5 font-semibold text-ln-text transition hover:bg-white/5"
          >
            <FiBookOpen />
            Como usar
          </Link>
        </div>

        {/* Janela do navegador com os prints reais; o celular fica por cima no canto. */}
        <div className="relative mt-12 md:mt-16 lg:pr-28">
          {/* No celular o print da tela grande fica ilegível: mostra a própria dashboard no celular. */}
          <div className="mx-auto w-64 overflow-hidden rounded-[2rem] border-[6px] border-[#1c1c1f] bg-[#0f0f10] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)] sm:hidden">
            <div className="relative aspect-[780/1100] overflow-hidden">
              <Image
                src="/images/dashboard/celular.png"
                alt="A dashboard aberta no celular: resumo da loja, etapas de configuração e desempenho"
                fill
                sizes="256px"
                className="object-cover object-top"
              />
            </div>
          </div>

          <div className="hidden overflow-hidden rounded-2xl border border-ln-line bg-ln-card sm:block shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)]">
            <div className="flex items-center gap-3 border-b border-ln-line px-4 py-3">
              <span className="flex gap-1.5" aria-hidden>
                <span className="size-2.5 rounded-full bg-white/15" />
                <span className="size-2.5 rounded-full bg-white/15" />
                <span className="size-2.5 rounded-full bg-white/15" />
              </span>
              <span className="mx-auto max-w-xs flex-1 truncate rounded-md bg-white/[0.06] px-3 py-1 text-center font-mono text-xs text-ln-muted">
                dash.shopeasy.site
              </span>
              <span className="w-[42px]" aria-hidden />
            </div>

            <div role="tablist" aria-label="Telas da dashboard" className="flex gap-1 overflow-x-auto border-b border-ln-line px-3 py-2">
              {SCREENS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  id={`dash-tab-${s.id}`}
                  aria-selected={screen === s.id}
                  aria-controls="dash-screen"
                  onClick={() => setScreen(s.id)}
                  className={cn(
                    "shrink-0 rounded-full px-3.5 py-1.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-ln-green",
                    screen === s.id ? "bg-white/[0.08] text-ln-text" : "text-ln-muted hover:text-ln-text",
                  )}
                >
                  {s.label}
                </button>
              ))}
            </div>

            <div id="dash-screen" role="tabpanel" aria-labelledby={`dash-tab-${current.id}`} className="relative aspect-[1366/820] bg-[#0f0f10]">
              {SCREENS.map((s) => (
                <Image
                  key={s.id}
                  src={s.src}
                  alt={s.alt}
                  fill
                  sizes="(min-width: 1152px) 1000px, 100vw"
                  priority={s.id === "visao-geral"}
                  className={cn("object-cover object-top transition-opacity duration-300", s.id === screen ? "opacity-100" : "opacity-0")}
                  aria-hidden={s.id !== screen}
                />
              ))}
            </div>
          </div>

          <div className="absolute -bottom-10 right-0 hidden w-48 rotate-3 overflow-hidden rounded-[1.75rem] border-[6px] border-[#1c1c1f] bg-[#0f0f10] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)] lg:block">
            <Image
              src="/images/dashboard/celular.png"
              alt="A dashboard aberta no celular"
              width={780}
              height={1688}
              sizes="192px"
              className="h-auto w-full"
            />
          </div>
        </div>

        <ul className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-ln-line bg-ln-line sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {POINTS.map((p) => (
            <li key={p.title} className="bg-ln-bg p-6">
              <span className="flex size-10 items-center justify-center rounded-xl border border-ln-green/25 bg-ln-green/10 text-ln-green">{p.icon}</span>
              <h3 className="mt-5 font-semibold text-white">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ln-muted">{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
