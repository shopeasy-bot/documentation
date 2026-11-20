"use client"

import Link from "next/link"
import { useState, type ReactNode } from "react"
import { cn } from "@/lib/cn"
import { ggsans } from "@/components/discord/font"
import { display } from "./fonts"

interface Command {
  name: string
  description: string
  plan: string
  title: string
  text: string
  points: string[]
  href: string
  reply: ReactNode
}

function Embed({ title, accent = "#10b981", children }: { title: string; accent?: string; children: ReactNode }) {
  return (
    <div className="relative flex max-w-md flex-col gap-1.5 rounded-lg border border-dc-border bg-dc-container py-3 pl-5 pr-4 text-sm">
      <span className="absolute inset-y-0 left-0 w-1 rounded-l-lg" style={{ backgroundColor: accent }} aria-hidden />
      <span className="text-base font-semibold text-dc-header">{title}</span>
      {children}
    </div>
  )
}

function Line({ k, v }: { k: string; v: string }) {
  return (
    <span className="flex justify-between gap-6">
      <span className="text-dc-muted">{k}</span>
      <span className="text-dc-header">{v}</span>
    </span>
  )
}

function Button({ children, tone = "grey" }: { children: ReactNode; tone?: "grey" | "green" | "blurple" }) {
  return (
    <span
      className={cn(
        "mt-1 inline-flex h-8 w-fit items-center rounded-lg px-4 text-sm font-medium text-white",
        tone === "green" && "bg-dc-green",
        tone === "blurple" && "bg-dc-blurple",
        tone === "grey" && "bg-dc-grey",
      )}
    >
      {children}
    </span>
  )
}

const COMMANDS: Command[] = [
  {
    name: "produto criar",
    description: "Cria, configura e publica produtos",
    plan: "Grátis",
    title: "Produtos com estoque que se controla",
    text: "Cadastre o produto, cole as chaves ou contas no estoque e publique no canal. Cada venda tira um item e entrega para o cliente.",
    points: ["Entrega automática ou manual", "Limite de compra por pedido", "Lista de esgotados com /produto esgotados"],
    href: "/docs/products",
    reply: (
      <Embed title="Conta Premium">
        <span className="text-dc-text">Acesso vitalício, entregue assim que o pagamento cair.</span>
        <Line k="Preço" v="R$ 19,90" />
        <Line k="Estoque" v="34 unidades" />
        <span className="flex gap-2">
          <Button tone="green">Comprar</Button>
        </span>
      </Embed>
    ),
  },
  {
    name: "pagamento configurar",
    description: "Gateways, aprovação manual e consulta de pagamentos",
    plan: "Grátis",
    title: "Conecte onde você quer receber",
    text: "O dinheiro vai direto para a sua conta no gateway. No plano grátis você já tem PIX Manual, Bravex Pay e a Carteira ShopEasy.",
    points: ["PIX com QR Code gerado na hora", "Aprovação manual quando precisar", "Mercado Pago e EFI Pay no Profissional"],
    href: "/docs/pagamentos",
    reply: (
      <Embed title="Formas de pagamento" accent="#5865f2">
        <Line k="PIX Manual" v="Ativo" />
        <Line k="Bravex Pay" v="Ativo" />
        <Line k="Mercado Pago" v="Profissional" />
        <Button tone="blurple">Configurar gateway</Button>
      </Embed>
    ),
  },
  {
    name: "cupom criar",
    description: "Cupons de desconto",
    plan: "Grátis",
    title: "Cupons para datas especiais",
    text: "Desconto de 1% a 100%, com limite de usos e valor mínimo. Dá para liberar só para um cargo ou só para um produto.",
    points: ["Limite de usos ou ilimitado", "Valor mínimo e máximo de compra", "Restrito a um cargo ou produto"],
    href: "/docs/cupons",
    reply: (
      <Embed title="Cupom criado">
        <Line k="Código" v="BLACK10" />
        <Line k="Desconto" v="10%" />
        <Line k="Usos" v="0 de 100" />
        <Line k="Compra mínima" v="R$ 15,00" />
      </Embed>
    ),
  },
  {
    name: "ticket configurar",
    description: "Sistema de tickets",
    plan: "Grátis",
    title: "Atendimento sem bagunça",
    text: "O cliente abre um ticket e ganha um canal que só ele e a sua equipe veem. Quando fecha, a conversa fica salva no canal de logs.",
    points: ["Prioridade baixa, normal, alta ou urgente", "Assumir ticket e ver o histórico do cliente", "Transcrição no canal de logs"],
    href: "/docs/tickets",
    reply: (
      <Embed title="Central de atendimento" accent="#5865f2">
        <span className="text-dc-text">Precisa de ajuda? Abra um ticket e a equipe responde por lá.</span>
        <Button tone="blurple">Abrir ticket</Button>
      </Embed>
    ),
  },
  {
    name: "vendas relatorio",
    description: "Relatório de vendas e compras de um usuário",
    plan: "Grátis",
    title: "Saiba quanto entrou",
    text: "Faturamento, número de vendas e mais vendidos do período. No Profissional, a IA escreve um resumo da semana e você ganha o /rank.",
    points: ["Log de cada venda para a equipe", "Perfil de compras de cada cliente", "Resumo semanal com IA no Profissional"],
    href: "/docs/vendas",
    reply: (
      <Embed title="Últimos 7 dias">
        <Line k="Faturamento" v="R$ 2.418,70" />
        <Line k="Vendas" v="132" />
        <Line k="Mais vendido" v="Conta Premium" />
      </Embed>
    ),
  },
  {
    name: "personalizar",
    description: "Cor da loja, card de produto e card de ticket",
    plan: "Essencial",
    title: "Com a cara da sua loja",
    text: "Escolha a cor da loja e monte o card de produto e de ticket. Com /bot, o ShopEasy usa o nome e o avatar da sua marca no servidor.",
    points: ["Cor e cards personalizados", "Nome e avatar do bot no servidor", "Bot exclusivo no plano Completo"],
    href: "/docs/configs/customization",
    reply: (
      <Embed title="Personalização" accent="#f47fff">
        <Line k="Cor da loja" v="#F47FFF" />
        <Line k="Card de produto" v="Com banner" />
        <Button>Editar card</Button>
      </Embed>
    ),
  },
]

export function SlashExplorer() {
  const [active, setActive] = useState(0)
  const cmd = COMMANDS[active]

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-14">
      <div className={cn(ggsans.className, "overflow-hidden rounded-xl bg-dc-chat text-[15px] text-dc-text ring-1 ring-white/10")}>
        {/* Resposta do bot */}
        <div className="flex min-h-56 flex-col justify-end px-4 pb-4 pt-6" aria-live="polite">
          <div key={active} className="flex animate-dc-in gap-4">
            <img src="/shopeasy.svg" alt="" className="mt-0.5 size-10 shrink-0 rounded-full" />
            <div className="min-w-0 flex-1">
              <div className="mb-1 text-sm text-dc-muted">
                <span className="font-medium text-dc-header">você</span> usou{" "}
                <span className="text-dc-link">/{cmd.name}</span>
              </div>
              <div className="mb-1 flex items-center gap-1.5">
                <span className="font-semibold text-dc-header">ShopEasy</span>
                <span className="rounded bg-dc-blurple px-1 text-[10px] font-semibold leading-4 text-white">APP</span>
              </div>
              {cmd.reply}
            </div>
          </div>
        </div>

        {/* Menu de comandos aberto acima da caixa de mensagem */}
        <div className="mx-4 rounded-t-lg bg-dc-container">
          <p className="px-3 pb-1 pt-2.5 text-xs font-semibold text-dc-muted">Comandos que correspondem a /</p>
          <div role="tablist" aria-label="Comandos do ShopEasy" aria-orientation="vertical" className="flex flex-col pb-2">
            {COMMANDS.map((c, i) => (
              <button
                key={c.name}
                type="button"
                role="tab"
                aria-selected={i === active}
                onClick={() => setActive(i)}
                className={cn(
                  "mx-2 flex items-center gap-3 rounded px-2 py-1.5 text-left outline-none focus-visible:ring-2 focus-visible:ring-dc-link",
                  i === active ? "bg-dc-hover" : "hover:bg-dc-hover/60",
                )}
              >
                <span className="shrink-0 font-semibold text-dc-header">/{c.name}</span>
                <span className="min-w-0 flex-1 truncate text-sm text-dc-muted">{c.description}</span>
                <span className="hidden shrink-0 text-xs text-dc-muted sm:block">ShopEasy</span>
              </button>
            ))}
          </div>
        </div>
        <div className="mx-4 mb-4 flex h-11 items-center rounded-b-lg bg-dc-secondary-darker px-4 text-dc-header">
          /{cmd.name}
          <span className="ml-0.5 h-5 w-px animate-pulse bg-dc-header" aria-hidden />
        </div>
      </div>

      <div key={active} className="animate-dc-in lg:pt-6">
        <p className="text-sm text-emerald-400">{cmd.plan === "Grátis" ? "Incluso no plano grátis" : `A partir do ${cmd.plan}`}</p>
        <h3 className={cn(display.className, "mt-2 text-3xl font-bold leading-tight text-white")}>{cmd.title}</h3>
        <p className="mt-4 max-w-prose text-lg leading-relaxed text-neutral-300">{cmd.text}</p>
        <ul className="mt-6 flex flex-col gap-2 text-neutral-300">
          {cmd.points.map((p) => (
            <li key={p} className="flex gap-3">
              <span className="mt-2.5 h-px w-4 shrink-0 bg-emerald-400" aria-hidden />
              {p}
            </li>
          ))}
        </ul>
        <Link href={cmd.href} className="mt-8 inline-block text-emerald-400 underline underline-offset-4 hover:text-emerald-300">
          Ler sobre /{cmd.name.split(" ")[0]} na documentação
        </Link>
      </div>
    </div>
  )
}
