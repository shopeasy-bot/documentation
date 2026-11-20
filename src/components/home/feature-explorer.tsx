"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { FiArrowRight, FiBarChart2, FiCheck, FiMessageCircle, FiPackage, FiSend, FiShoppingCart, FiTag } from "react-icons/fi";
import { cn } from "@/lib/cn";
import { DcActionRow, DcButton } from "@/components/discord/controls";
import { DiscordContainer, DiscordMessage, DiscordSeparator } from "@/components/discord/message";

interface Feature {
  id: string;
  icon: ReactNode;
  title: string;
  summary: string;
  bullets: string[];
  plan: string;
  href: string;
  preview: ReactNode;
}

const ACCENT = "#10b981";

const FEATURES: Feature[] = [
  {
    id: "produtos",
    icon: <FiPackage />,
    title: "Produtos e estoque",
    summary: "Publique produtos com imagem, preço, desconto e estoque que baixa sozinho a cada venda.",
    bullets: [
      "Entrega automática (chaves, contas, links) ou manual",
      "Limite de compra por pedido",
      "Catálogos para agrupar produtos (Essencial)",
      "Lista de produtos esgotados com um comando",
    ],
    plan: "Grátis",
    href: "/docs/products",
    preview: (
      <DiscordMessage command="/produto definir">
        <DiscordContainer accent={ACCENT} content={"## Conta Premium\nAcesso vitalício, entrega imediata após o pagamento.\n\n💰 **R$ 19,90** ~~R$ 29,90~~\n📦 **34** unidades em estoque"}>
          <DiscordSeparator />
          <DcActionRow>
            <DcButton label="Comprar" emoji="🛒" style="success" />
            <DcButton label="Detalhes" emoji="📄" />
          </DcActionRow>
        </DiscordContainer>
      </DiscordMessage>
    ),
  },
  {
    id: "carrinho",
    icon: <FiShoppingCart />,
    title: "Carrinho e checkout",
    summary: "Cada compra abre um carrinho privado para o cliente revisar, aplicar cupom e pagar sem sair do Discord.",
    bullets: [
      "Canal privado para cada cliente",
      "Quantidade, cupom e termos de compra no mesmo lugar",
      "QR Code e PIX copia e cola gerados na hora",
      "Carrinho expira sozinho se o cliente desistir",
    ],
    plan: "Grátis",
    href: "/docs/carrinho",
    preview: (
      <DiscordMessage>
        <DiscordContainer accent={ACCENT} content={"### 🛒 Carrinho de @cliente\n**1x** Conta Premium — R$ 19,90\nCupom `BLACK10` — **-10%**\n\n**Total: R$ 17,91**"}>
          <DiscordSeparator />
          <DcActionRow>
            <DcButton label="Ir para o pagamento" emoji="✅" style="success" />
            <DcButton label="Cupom" emoji="🏷️" />
            <DcButton label="Cancelar" style="danger" />
          </DcActionRow>
        </DiscordContainer>
      </DiscordMessage>
    ),
  },
  {
    id: "entrega",
    icon: <FiSend />,
    title: "Entrega automática",
    summary: "Pagamento aprovado, produto entregue. O cliente recebe na hora, até de madrugada.",
    bullets: [
      "Entrega no privado (DM) ou no próprio carrinho",
      "Cargo automático para quem comprou",
      "Notificação pública de venda (opcional)",
      "Pedido de avaliação depois da entrega",
    ],
    plan: "Grátis",
    href: "/docs/vendas",
    preview: (
      <DiscordMessage timestamp="Hoje às 03:12">
        <DiscordContainer accent={ACCENT} content={"### ✅ Pagamento aprovado!\nObrigado pela compra, **@cliente**.\n\n**Seu produto:**\n`PREM-8F2K-QX91-7LMA`\n\n-# Pedido #4821 · entregue em 2 segundos"}>
          <DiscordSeparator />
          <DcActionRow>
            <DcButton label="Avaliar compra" emoji="⭐" style="primary" />
          </DcActionRow>
        </DiscordContainer>
      </DiscordMessage>
    ),
  },
  {
    id: "cupons",
    icon: <FiTag />,
    title: "Cupons e promoções",
    summary: "Crie cupons com limite de uso e valor mínimo para movimentar datas especiais e campanhas.",
    bullets: [
      "Desconto de 1% a 100%",
      "Limite de usos (ou ilimitado)",
      "Valor mínimo e máximo de compra",
      "Restrito a um cargo ou a um produto",
    ],
    plan: "Grátis",
    href: "/docs/cupons",
    preview: (
      <DiscordMessage command="/cupom criar" ephemeral>
        <DiscordContainer accent={ACCENT} content={"### 🏷️ Cupom criado\n**Código:** `BLACK10`\n**Desconto:** 10%\n**Usos:** 0 de 100\n**Compra mínima:** R$ 15,00"} />
      </DiscordMessage>
    ),
  },
  {
    id: "tickets",
    icon: <FiMessageCircle />,
    title: "Tickets e atendimento",
    summary: "Painel de suporte para tirar dúvidas antes da compra e resolver problemas depois dela.",
    bullets: [
      "Canal visível só para o cliente e a equipe",
      "Prioridade: baixa, normal, alta ou urgente",
      "Assumir ticket e ver o histórico do cliente",
      "Transcrição salva no canal de logs",
    ],
    plan: "Grátis",
    href: "/docs/tickets",
    preview: (
      <DiscordMessage>
        <DiscordContainer accent={ACCENT} content={"## 🎫 Central de atendimento\nPrecisa de ajuda? Abra um ticket e nossa equipe responde por lá."}>
          <DiscordSeparator />
          <DcActionRow>
            <DcButton label="Abrir ticket" emoji="🎫" style="primary" />
          </DcActionRow>
        </DiscordContainer>
      </DiscordMessage>
    ),
  },
  {
    id: "relatorios",
    icon: <FiBarChart2 />,
    title: "Relatórios e IA",
    summary: "Acompanhe faturamento, ranking de clientes e peça para a IA resumir como foi a semana.",
    bullets: [
      "Relatório de vendas e perfil de cliente",
      "Log de cada venda no canal da equipe",
      "Ranking (/rank) e resumo semanal com IA",
      "Produtos e canais gerados com IA",
    ],
    plan: "Grátis + IA no Essencial",
    href: "/docs/vendas",
    preview: (
      <DiscordMessage command="/vendas relatorio" ephemeral>
        <DiscordContainer accent={ACCENT} content={"### 📊 Relatório — últimos 7 dias\n**Faturamento:** R$ 2.418,70\n**Vendas:** 132 · **Ticket médio:** R$ 18,32\n**Mais vendido:** Conta Premium (58)\n\n-# +23% em relação à semana anterior"} />
      </DiscordMessage>
    ),
  },
];

export function FeatureExplorer() {
  const [active, setActive] = useState(FEATURES[0].id);
  const feature = FEATURES.find((f) => f.id === active) ?? FEATURES[0];

  return (
    <div className="grid gap-6 text-left lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <div
        className="-mx-4 flex snap-x gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0"
        role="tablist"
        aria-label="Recursos do ShopEasy"
      >
        {FEATURES.map((f) => {
          const selected = f.id === active;
          return (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`feature-${f.id}`}
              onClick={() => setActive(f.id)}
              onMouseEnter={() => setActive(f.id)}
              className={cn(
                "group flex shrink-0 snap-start items-center gap-3 rounded-2xl border p-3 text-left transition-all duration-300 lg:shrink lg:items-start lg:gap-4 lg:p-4",
                selected
                  ? "border-emerald-500/40 bg-emerald-500/[0.07] shadow-lg shadow-emerald-500/5"
                  : "border-neutral-200/60 bg-neutral-50/40 hover:border-emerald-500/20 dark:border-neutral-800/60 dark:bg-neutral-900/20",
              )}
            >
              <span
                className={cn(
                  "flex size-8 shrink-0 items-center justify-center rounded-xl border text-base transition-colors lg:size-10 lg:text-lg",
                  selected
                    ? "border-emerald-500/40 bg-emerald-500/20 text-emerald-500"
                    : "border-neutral-200 text-neutral-500 dark:border-neutral-800 dark:text-neutral-400",
                )}
              >
                {f.icon}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-2">
                  <span className="whitespace-nowrap text-sm font-semibold text-neutral-900 dark:text-neutral-100">{f.title}</span>
                  <FiArrowRight
                    className={cn(
                      "hidden size-4 shrink-0 transition-all lg:block",
                      selected ? "translate-x-0 text-emerald-500 opacity-100" : "-translate-x-1 opacity-0",
                    )}
                  />
                </span>
                <span className="mt-0.5 hidden text-xs leading-relaxed text-neutral-500 dark:text-neutral-400 lg:block">
                  {f.summary}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div
        id={`feature-${feature.id}`}
        role="tabpanel"
        key={feature.id}
        className="flex animate-dc-in flex-col gap-5 rounded-3xl border border-neutral-200/60 bg-neutral-50/60 p-5 dark:border-neutral-800/60 dark:bg-neutral-900/30 sm:p-6"
      >
        <div className="overflow-hidden rounded-xl border border-black/20 shadow-xl shadow-black/20">
          <div className="flex items-center gap-2 bg-dc-darker px-4 py-2 text-xs text-dc-muted">
            <span className="text-dc-muted">#</span>
            <span className="font-medium text-dc-header">loja</span>
            <span className="ml-auto rounded bg-dc-chat px-1.5 py-0.5 text-[10px]">Prévia ilustrativa</span>
          </div>
          {feature.preview}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">{feature.title}</h3>
          <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
            {feature.plan}
          </span>
        </div>
        <p className="-mt-2 text-sm text-neutral-500 dark:text-neutral-400 lg:hidden">{feature.summary}</p>
        <ul className="grid gap-2 sm:grid-cols-2">
          {feature.bullets.map((b) => (
            <li key={b} className="flex items-start gap-2 text-sm text-neutral-600 dark:text-neutral-300">
              <FiCheck className="mt-0.5 size-4 shrink-0 text-emerald-500" />
              {b}
            </li>
          ))}
        </ul>
        <Link
          href={feature.href}
          className="inline-flex w-fit items-center gap-2 text-sm font-medium text-emerald-600 hover:underline dark:text-emerald-400"
        >
          Ver na documentação
          <FiArrowRight className="size-4" />
        </Link>
      </div>
    </div>
  );
}
