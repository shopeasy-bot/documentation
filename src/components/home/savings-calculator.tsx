"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/cn";
import { GATEWAYS, PLANS, type PlanId } from "@/lib/shopeasy-data";

const PLAN_PRICE: Record<PlanId, number> = { basic: 0, essential: 4.9, professional: 8.9, complete: 14.9 };
const COMMISSIONS = [5, 10, 15];
const CHOICES = GATEWAYS.filter((g) => g.feePercent !== null && g.method !== "Saldo");

const brl = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

/**
 * Compara o que sobra no fim do mês vendendo com o ShopEasy (mensalidade + taxa do gateway)
 * contra uma plataforma que cobra comissão por venda. Estimativa simples: a taxa fixa por
 * transação de alguns gateways fica de fora.
 */
export function SavingsCalculator() {
  const id = useId();
  const [revenue, setRevenue] = useState(3000);
  const [commission, setCommission] = useState(10);
  const [gatewayName, setGatewayName] = useState("Mercado Pago");
  const gateway = CHOICES.find((g) => g.name === gatewayName) ?? CHOICES[0];
  const plan = PLANS.find((p) => p.id === gateway.minPlan) ?? PLANS[0];

  const gatewayFee = (revenue * (gateway.feePercent ?? 0)) / 100;
  const shopeasyCost = PLAN_PRICE[plan.id] + gatewayFee;
  const otherCost = (revenue * commission) / 100 + gatewayFee;
  const saved = Math.max(0, otherCost - shopeasyCost);
  const keepPct = revenue > 0 ? ((revenue - shopeasyCost) / revenue) * 100 : 100;

  return (
    <div className="grid gap-6 rounded-3xl border border-neutral-200/60 bg-neutral-50/60 p-5 text-left dark:border-neutral-800/60 dark:bg-neutral-900/30 sm:p-8 lg:grid-cols-2">
      <div className="flex flex-col gap-6">
        <div>
          <label htmlFor={`${id}-rev`} className="flex items-baseline justify-between gap-2 text-sm font-medium text-neutral-700 dark:text-neutral-200">
            Quanto sua loja vende por mês
            <span className="text-lg font-bold text-neutral-900 dark:text-white">{brl(revenue)}</span>
          </label>
          <input
            id={`${id}-rev`}
            type="range"
            min={100}
            max={50000}
            step={100}
            value={revenue}
            onChange={(e) => setRevenue(Number(e.target.value))}
            className="mt-3 w-full accent-emerald-500"
          />
          <div className="mt-1 flex justify-between text-[11px] text-neutral-500">
            <span>R$ 100</span>
            <span>R$ 50 mil</span>
          </div>
        </div>

        <fieldset>
          <legend className="text-sm font-medium text-neutral-700 dark:text-neutral-200">Comissão da outra plataforma</legend>
          <div className="mt-2 flex gap-2">
            {COMMISSIONS.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={commission === c}
                onClick={() => setCommission(c)}
                className={cn(
                  "flex-1 rounded-xl border py-2 text-sm font-semibold transition-colors",
                  commission === c
                    ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                    : "border-neutral-200 text-neutral-500 hover:border-emerald-500/30 dark:border-neutral-800",
                )}
              >
                {c}%
              </button>
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor={`${id}-gw`} className="text-sm font-medium text-neutral-700 dark:text-neutral-200">
            Gateway de pagamento
          </label>
          <select
            id={`${id}-gw`}
            value={gateway.name}
            onChange={(e) => setGatewayName(e.target.value)}
            className="mt-2 w-full rounded-xl border border-neutral-200 bg-white px-3 py-2 text-sm text-neutral-800 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100"
          >
            {CHOICES.map((g) => (
              <option key={g.name} value={g.name}>
                {g.name} — {g.fee}
              </option>
            ))}
          </select>
          <p className="mt-1.5 text-[11px] text-neutral-500">
            Plano mínimo para este gateway: <strong>{plan.name}</strong> ({plan.price})
          </p>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.07] p-5">
        <div>
          <p className="text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400">Você economiza por mês</p>
          <p className="mt-1 text-4xl font-bold text-neutral-900 tabular-nums dark:text-white">{brl(saved)}</p>
          <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
            {brl(saved * 12)} por ano, comparado a uma plataforma com {commission}% de comissão.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <Bar label="Com ShopEasy" value={shopeasyCost} max={Math.max(otherCost, 1)} highlight />
          <Bar label={`Plataforma com ${commission}%`} value={otherCost} max={Math.max(otherCost, 1)} />
        </div>

        <p className="text-xs text-neutral-500 dark:text-neutral-400">
          Com o ShopEasy você fica com <strong className="text-neutral-800 dark:text-neutral-100">{keepPct.toFixed(1)}%</strong>{" "}
          do que vende. Estimativa: soma a mensalidade do plano e a taxa percentual do gateway; taxas fixas por
          transação ficam de fora.
        </p>
      </div>
    </div>
  );
}

function Bar({ label, value, max, highlight }: { label: string; value: number; max: number; highlight?: boolean }) {
  return (
    <div>
      <div className="flex justify-between text-xs">
        <span className="text-neutral-600 dark:text-neutral-300">{label}</span>
        <span className="font-semibold tabular-nums text-neutral-900 dark:text-neutral-100">{brl(value)} em custos</span>
      </div>
      <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-800">
        <div
          className={cn("h-full rounded-full transition-all duration-500", highlight ? "bg-emerald-500" : "bg-neutral-400 dark:bg-neutral-600")}
          style={{ width: `${Math.max(2, (value / max) * 100)}%` }}
        />
      </div>
    </div>
  );
}
