import type { IconName } from "./icon"

export type NavItem = { label: string; href: string; desc: string; icon: IconName }
export type NavGroup = { label: string; items: NavItem[] }

/** Menu do site em grupos. Âncoras da home funcionam de qualquer página. */
export const NAV_GROUPS: NavGroup[] = [
  {
    label: "Produto",
    items: [
      { label: "Como funciona", href: "/#como-funciona", desc: "Do clique em Comprar até a entrega na DM", icon: "zap" },
      { label: "IA de atendimento", href: "/#ia", desc: "Responde clientes e chama a equipe quando precisa", icon: "sparkles" },
      { label: "Lia", href: "/lia", desc: "A assistente que ajuda você na dashboard", icon: "lia" },
      { label: "Pagamentos", href: "/#pagamentos", desc: "PIX, cartão, cripto e saldo da loja", icon: "card" },
      { label: "ShopEasy Wallet", href: "/wallet", desc: "Receba por PIX e saque para a sua conta", icon: "wallet" },
      { label: "Marketplace", href: "/#marketplace", desc: "Seus produtos no shopeasy.sale", icon: "store" },
      { label: "Integrações", href: "/#integracoes", desc: "Engaja Já, impulsos, WhatsApp e API", icon: "blocks" },
      { label: "Bot exclusivo", href: "/bot-exclusivo", desc: "Um bot com o nome e o avatar da sua loja", icon: "bot" },
    ],
  },
  {
    label: "Recursos",
    items: [
      { label: "Documentação", href: "/docs", desc: "Guias de cada comando e configuração", icon: "book" },
      { label: "Curso de vendas", href: "/curso", desc: "Aulas para estruturar e escalar a loja", icon: "course" },
      { label: "Blog", href: "/blog", desc: "Novidades e dicas para vender mais", icon: "file" },
      { label: "Suporte", href: "/support", desc: "Fale com a equipe do ShopEasy", icon: "headset" },
      { label: "App Android", href: "/app", desc: "Alertas de venda no celular", icon: "phone" },
      { label: "Sugestões", href: "/sugestoes", desc: "Peça um recurso novo", icon: "idea" },
    ],
  },
]

/** Links diretos, ao lado dos grupos. */
export const NAV_LINKS = [
  { label: "Planos", href: "/plans" },
  { label: "Documentação", href: "/docs" },
] as const

export const FOOTER_GROUPS = [
  {
    title: "Produto",
    links: [
      { label: "Como funciona", href: "/#como-funciona" },
      { label: "IA de atendimento", href: "/#ia" },
      { label: "Lia", href: "/lia" },
      { label: "Pagamentos", href: "/#pagamentos" },
      { label: "Planos", href: "/plans" },
      { label: "Bot exclusivo", href: "/bot-exclusivo" },
    ],
  },
  {
    title: "Plataforma",
    links: [
      { label: "Dashboard", href: "/login" },
      { label: "Marketplace", href: "https://shopeasy.sale" },
      { label: "ShopEasy Wallet", href: "/wallet" },
      { label: "App Android", href: "/app" },
      { label: "API", href: "/docs/dev" },
    ],
  },
  {
    title: "Ajuda",
    links: [
      { label: "Documentação", href: "/docs" },
      { label: "Suporte", href: "/support" },
      { label: "Blog", href: "/blog" },
      { label: "Sugestões", href: "/sugestoes" },
      { label: "Servidor oficial", href: "/discord" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Termos de uso", href: "/terms" },
      { label: "Reclamações", href: "/reclamacoes" },
    ],
  },
] as const
