/** Contrato e regras da página /status. Sem acesso à rede: a leitura fica em status-check.ts. */
export type ServiceStatus = "up" | "slow" | "down" | "unknown"

export type ServiceId =
  | "api" | "database" | "redis"
  | "bot" | "exclusiveBots" | "discord"
  | "dashboard" | "marketplace" | "storage" | "canvas"

export type ServiceReading = { status: ServiceStatus; latencyMs?: number | null; lastSeenAt?: string | null }
export type Incident = { service: string; startedAt: string; resolvedAt: string | null }

export type StatusSnapshot = {
  checkedAt: string
  services: Record<ServiceId, ServiceReading>
  /** null = o histórico não pôde ser lido agora. */
  incidents: Incident[] | null
}

/** De quanto em quanto tempo a página pede uma leitura nova. */
export const REFRESH_MS = 15_000

type ServiceInfo = { id: ServiceId; name: string; does: string; impact: string }

/** `does`: o que o serviço faz. `impact`: o que o lojista percebe quando ele falha. */
export const SERVICE_GROUPS: { title: string; services: ServiceInfo[] }[] = [
  {
    title: "No Discord",
    services: [
      { id: "bot", name: "Bot ShopEasy", does: "O bot público, usado pela maioria das lojas", impact: "Comandos, carrinhos e entregas podem não responder nas lojas com o bot público." },
      { id: "exclusiveBots", name: "Bots exclusivos", does: "Os bots com nome e avatar da loja, do plano Completo", impact: "Parte dos bots exclusivos parou de dar sinal." },
      { id: "discord", name: "Discord", does: "Serviço do próprio Discord, do qual os bots dependem", impact: "As entregas ficam na fila e são retomadas quando o Discord voltar." },
    ],
  },
  {
    title: "Na web",
    services: [
      { id: "dashboard", name: "Dashboard", does: "O painel para cuidar da loja pelo navegador", impact: "O painel pode não abrir. As vendas no Discord não dependem dele." },
      { id: "marketplace", name: "Marketplace", does: "A vitrine pública em shopeasy.sale", impact: "A vitrine pode não abrir. As vendas no Discord não dependem dela." },
    ],
  },
  {
    title: "Por trás de tudo",
    services: [
      { id: "api", name: "API", does: "Liga o bot, a dashboard e os pagamentos", impact: "Bot, dashboard e pagamentos podem falhar." },
      { id: "database", name: "Banco de dados", does: "Guarda lojas, produtos e pedidos", impact: "Bot, dashboard e pagamentos podem falhar." },
      { id: "redis", name: "Cache e filas", does: "Sessões e tarefas agendadas", impact: "Logins e tarefas agendadas podem atrasar." },
      { id: "storage", name: "Blob Storage", does: "Guarda as imagens e os arquivos das lojas", impact: "Imagens podem não carregar e envios de arquivo podem falhar." },
      { id: "canvas", name: "Gerador de imagens", does: "Monta os banners dos bots exclusivos", impact: "Banners novos podem demorar a aparecer." },
    ],
  },
]

const ALL = SERVICE_GROUPS.flatMap((g) => g.services)

export const STATUS_LABEL: Record<ServiceStatus, string> = {
  up: "No ar",
  slow: "Instável",
  down: "Fora do ar",
  unknown: "Sem leitura",
}

const list = (names: string[]) => new Intl.ListFormat("pt-BR", { type: "conjunction" }).format(names)

/** Frase principal da página. "Tudo no ar" só quando todos foram lidos e estão no ar. */
export function summarize(services: StatusSnapshot["services"]): { status: ServiceStatus; title: string; detail: string } {
  const named = (s: ServiceStatus) => ALL.filter((x) => services[x.id].status === s).map((x) => x.name)
  const down = named("down")
  const slow = named("slow")
  const unknown = named("unknown")

  if (down.length) {
    return {
      status: "down",
      title: down.length === 1 ? `${down[0]} fora do ar.` : `${down.length} serviços fora do ar.`,
      detail: slow.length ? `Fora do ar: ${list(down)}. Com instabilidade: ${list(slow)}.` : `Sem resposta agora: ${list(down)}.`,
    }
  }
  if (slow.length) return { status: "slow", title: "Instabilidade agora.", detail: `Mais lento ou falhando em parte: ${list(slow)}.` }
  if (unknown.length) return { status: "unknown", title: "Nenhuma falha encontrada.", detail: `Não conseguimos ler agora: ${list(unknown)}. Os outros serviços estão no ar.` }
  return { status: "up", title: "Tudo no ar.", detail: `Os ${ALL.length} serviços do ShopEasy responderam normalmente.` }
}
