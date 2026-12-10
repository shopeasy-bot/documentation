/** Links do menu e do rodapé do site. Âncoras da home funcionam de qualquer página. */
export const NAV_LINKS = [
  { label: "Como funciona", href: "/#como-funciona" },
  { label: "IA", href: "/#ia" },
  { label: "Marketplace", href: "/#marketplace" },
  { label: "Pagamentos", href: "/#pagamentos" },
  { label: "Planos", href: "/plans" },
  { label: "Documentação", href: "/docs" },
] as const

export const FOOTER_GROUPS = [
  {
    title: "Produto",
    links: [
      { label: "Como funciona", href: "/#como-funciona" },
      { label: "IA de atendimento", href: "/#ia" },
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
      { label: "Carteira", href: "/wallet" },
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
