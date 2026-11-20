"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { FaBitcoin, FaCreditCard, FaPix, FaWallet } from "react-icons/fa6";
import { FiArrowRight, FiLock } from "react-icons/fi";
import { cn } from "@/lib/cn";
import { GATEWAYS, PLANS, type GatewayMethod } from "@/lib/shopeasy-data";

const METHOD_ICON: Record<GatewayMethod, ReactNode> = {
  PIX: <FaPix />,
  Cartão: <FaCreditCard />,
  Cripto: <FaBitcoin />,
  Saldo: <FaWallet />,
};

const FILTERS: ("Todos" | GatewayMethod)[] = ["Todos", "PIX", "Cartão", "Cripto", "Saldo"];

const planName = (id: string) => PLANS.find((p) => p.id === id)?.name ?? id;

export function PaymentExplorer() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("Todos");
  const [open, setOpen] = useState<string | null>("Bravex Pay");
  const list = filter === "Todos" ? GATEWAYS : GATEWAYS.filter((g) => g.method === filter);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Filtrar por método">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={cn(
              "rounded-full border px-4 py-1.5 text-xs font-medium transition-colors",
              filter === f
                ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                : "border-neutral-200 text-neutral-500 hover:border-emerald-500/30 dark:border-neutral-800 dark:text-neutral-400",
            )}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 items-start gap-3 text-left sm:grid-cols-2 lg:grid-cols-3">
        {list.map((g) => {
          const expanded = open === g.name;
          return (
            <button
              key={g.name}
              type="button"
              aria-expanded={expanded}
              onClick={() => setOpen(expanded ? null : g.name)}
              className={cn(
                "group flex animate-dc-pop flex-col gap-3 rounded-2xl border p-4 text-left transition-all duration-300",
                expanded
                  ? "border-emerald-500/40 bg-emerald-500/[0.07]"
                  : "border-neutral-200/60 bg-neutral-50/40 hover:-translate-y-0.5 hover:border-emerald-500/25 dark:border-neutral-800/60 dark:bg-neutral-900/20",
              )}
            >
              <div className="flex items-center gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/10 text-emerald-500">
                  {METHOD_ICON[g.method]}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold text-neutral-900 dark:text-neutral-100">{g.name}</span>
                  <span className="block text-xs text-neutral-500 dark:text-neutral-400">
                    {g.method} · {g.kind}
                  </span>
                </span>
                <span
                  className={cn(
                    "shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide",
                    g.minPlan === "basic"
                      ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                      : "bg-neutral-200/70 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300",
                  )}
                >
                  {g.minPlan === "basic" ? "Grátis" : planName(g.minPlan)}
                </span>
              </div>

              <div
                className={cn(
                  "grid transition-all duration-300",
                  expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                )}
              >
                <div className="overflow-hidden">
                  <p className="text-xs leading-relaxed text-neutral-600 dark:text-neutral-300">{g.note}</p>
                  <dl className="mt-3 grid grid-cols-2 gap-2 text-xs">
                    <div className="rounded-lg bg-neutral-100 p-2 dark:bg-neutral-900/60">
                      <dt className="text-neutral-500">Taxa do gateway</dt>
                      <dd className="font-semibold text-neutral-900 dark:text-neutral-100">{g.fee}</dd>
                    </div>
                    <div className="rounded-lg bg-neutral-100 p-2 dark:bg-neutral-900/60">
                      <dt className="text-neutral-500">Taxa ShopEasy</dt>
                      <dd className="font-semibold text-emerald-600 dark:text-emerald-400">0%</dd>
                    </div>
                  </dl>
                  {g.exclusive && (
                    <p className="mt-2 flex items-center gap-1.5 text-[11px] text-neutral-500">
                      <FiLock className="size-3" /> Só no bot exclusivo
                    </p>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <p className="text-xs text-neutral-500 dark:text-neutral-400">
        O dinheiro cai direto na conta do gateway que você conectar. Taxas informadas no menu do bot; confira sempre no
        site de cada gateway.{" "}
        <Link href="/docs/pagamentos" className="inline-flex items-center gap-1 text-emerald-600 hover:underline dark:text-emerald-400">
          Tabela completa <FiArrowRight className="size-3" />
        </Link>
      </p>
    </div>
  );
}
