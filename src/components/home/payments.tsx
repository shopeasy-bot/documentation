"use client"

import Link from "next/link"
import { useId, useState } from "react"
import { cn } from "@/lib/cn"
import { GATEWAYS, PLANS, type GatewayMethod, type PlanId } from "@/lib/shopeasy-data"
import { display } from "./fonts"

const PLAN_PRICE: Record<PlanId, number> = { basic: 0, essential: 4.9, professional: 8.9, complete: 14.9 }
const planName = (id: PlanId) => PLANS.find((p) => p.id === id)?.name ?? id
const brl = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })

const FILTERS: (GatewayMethod | "Todos")[] = ["Todos", "PIX", "Cartão", "Cripto", "Saldo"]

export function GatewayTable() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("Todos")
  const rows = filter === "Todos" ? GATEWAYS : GATEWAYS.filter((g) => g.method === filter)

  return (
    <div>
      <div className="flex flex-wrap gap-1" role="group" aria-label="Filtrar por forma de pagamento">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={cn(
              "rounded-md px-3 py-1.5 text-sm transition-colors outline-none focus-visible:ring-2 focus-visible:ring-emerald-400",
              filter === f ? "bg-white text-neutral-950" : "text-neutral-400 hover:bg-white/5 hover:text-white",
            )}
          >
            {f}
          </button>
        ))}
      </div>

      <table className="mt-4 w-full text-left text-sm">
        <thead className="text-neutral-500">
          <tr className="border-b border-white/10">
            <th scope="col" className="py-2 pr-3 font-normal">Gateway</th>
            <th scope="col" className="hidden py-2 pr-3 font-normal sm:table-cell">Recebe</th>
            <th scope="col" className="py-2 pr-3 font-normal">Taxa do gateway</th>
            <th scope="col" className="py-2 font-normal">Plano</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((g) => (
            <tr key={g.name} className="border-b border-white/5 align-top">
              <td className="py-3 pr-3">
                <span className="font-medium text-white">{g.name}</span>
                <span className="block text-xs text-neutral-500 sm:hidden">{g.method}</span>
              </td>
              <td className="hidden py-3 pr-3 text-neutral-300 sm:table-cell">{g.method}</td>
              <td className="py-3 pr-3 tabular-nums text-neutral-300">{g.fee}</td>
              <td className="py-3">
                <span className={g.minPlan === "basic" ? "text-emerald-400" : "text-neutral-300"}>
                  {g.minPlan === "basic" ? "Grátis" : planName(g.minPlan)}
                </span>
                {g.exclusive && <span className="block text-xs text-neutral-500">bot exclusivo</span>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-4 text-sm text-neutral-500">
        Taxas informadas no menu do bot. Confira sempre no site do gateway.{" "}
        <Link href="/docs/pagamentos" className="text-neutral-300 underline underline-offset-4 hover:text-white">
          Detalhes de cada gateway
        </Link>
      </p>
    </div>
  )
}

const CALC_GATEWAYS = GATEWAYS.filter((g) => g.feePercent !== null && g.method !== "Saldo")

const field =
  "mx-1 inline-block rounded-md border border-white/15 bg-white/5 px-2 py-0.5 text-white outline-none focus-visible:border-emerald-400 focus-visible:ring-2 focus-visible:ring-emerald-400/40"

/**
 * Comparação em forma de frase. Estimativa simples: mensalidade do plano mínimo do gateway +
 * taxa percentual; a taxa fixa por transação de alguns gateways fica de fora.
 */
export function CommissionCalculator() {
  const id = useId()
  const [revenue, setRevenue] = useState(3000)
  const [commission, setCommission] = useState(10)
  const [gatewayName, setGatewayName] = useState("Mercado Pago")
  const gateway = CALC_GATEWAYS.find((g) => g.name === gatewayName) ?? CALC_GATEWAYS[0]

  const fee = (revenue * (gateway.feePercent ?? 0)) / 100
  const withUs = PLAN_PRICE[gateway.minPlan] + fee
  const withOther = (revenue * commission) / 100 + fee
  const saved = Math.max(0, withOther - withUs)

  return (
    <div>
      <p className="text-xl leading-[2.4rem] text-neutral-300">
        Vendendo
        <label className="sr-only" htmlFor={`${id}-r`}>Faturamento por mês</label>
        <select id={`${id}-r`} value={revenue} onChange={(e) => setRevenue(Number(e.target.value))} className={field}>
          {[500, 1000, 3000, 5000, 10000, 25000, 50000].map((v) => (
            <option key={v} value={v} className="bg-neutral-900">
              {brl(v)}
            </option>
          ))}
        </select>
        por mês e recebendo pelo
        <label className="sr-only" htmlFor={`${id}-g`}>Gateway</label>
        <select id={`${id}-g`} value={gateway.name} onChange={(e) => setGatewayName(e.target.value)} className={field}>
          {CALC_GATEWAYS.map((g) => (
            <option key={g.name} value={g.name} className="bg-neutral-900">
              {g.name}
            </option>
          ))}
        </select>
        , uma plataforma que cobra
        <label className="sr-only" htmlFor={`${id}-c`}>Comissão da outra plataforma</label>
        <select id={`${id}-c`} value={commission} onChange={(e) => setCommission(Number(e.target.value))} className={field}>
          {[5, 8, 10, 15, 20].map((v) => (
            <option key={v} value={v} className="bg-neutral-900">
              {v}%
            </option>
          ))}
        </select>
        de comissão custaria {brl(withOther)}, já somando a taxa do gateway. Com o ShopEasy, o custo total é {brl(withUs)}.
      </p>

      <p className="mt-8 text-neutral-400">Sobra no seu bolso por mês</p>
      <p className={cn(display.className, "text-6xl font-extrabold tracking-tight text-emerald-400 tabular-nums sm:text-7xl")} aria-live="polite">
        {brl(saved)}
      </p>
      <p className="mt-3 text-sm text-neutral-500">
        Conta: plano {planName(gateway.minPlan)} ({PLAN_PRICE[gateway.minPlan] ? `${brl(PLAN_PRICE[gateway.minPlan])}/mês` : "grátis"}) mais a taxa
        de {gateway.fee} do {gateway.name}, que você paga em qualquer plataforma. Taxas fixas por transação ficam de fora.
      </p>
    </div>
  )
}
