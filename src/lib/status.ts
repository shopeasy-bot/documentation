import type { IconName } from "@/components/site/icon"

/** Contrato e regras da página /status. Sem acesso à rede: a leitura fica em status-check.ts. */
export type ServiceStatus = "up" | "slow" | "down" | "unknown"

export type ServiceId =
  | "api" | "database" | "redis"
  | "bot" | "exclusiveBots" | "discord"
  | "dashboard" | "marketplace" | "storage" | "canvas"

export type ServiceReading = { status: ServiceStatus; latencyMs?: number | null; lastSeenAt?: string | null }
export type Incident = { service: string; startedAt: string; resolvedAt: string | null }

/** Uma leitura por minuto, guardada pelo servidor. */
export type StatusSample = { at: string; services: Record<ServiceId, Pick<ServiceReading, "status" | "latencyMs">> }

export type StatusSnapshot = {
  checkedAt: string
  services: Record<ServiceId, ServiceReading>
  /** Da mais antiga para a mais nova, no máximo HISTORY_SIZE. */
  history: StatusSample[]
  /** null = o histórico não pôde ser lido agora. */
  incidents: Incident[] | null
}

/** De quanto em quanto tempo a página pede uma leitura nova. */
export const REFRESH_MS = 15_000
/** Meia hora de gráfico, um ponto por minuto. */
export const HISTORY_SIZE = 30

export type ServiceInfo = { id: ServiceId; icon: IconName | "discord"; name: string; does: string; impact: string }

/** `does`: o que o serviço faz. `impact`: o que o lojista percebe quando ele falha. */
export const SERVICE_GROUPS: { title: string; services: ServiceInfo[] }[] = [
  {
    title: "No Discord",
    services: [
      { id: "bot", icon: "store", name: "Bot ShopEasy", does: "O bot público, usado pela maioria das lojas", impact: "Comandos, carrinhos e entregas podem não responder nas lojas com o bot público." },
      { id: "exclusiveBots", icon: "bot", name: "Bots exclusivos", does: "Os bots com nome e avatar da loja, do plano Completo", impact: "Parte dos bots exclusivos parou de dar sinal." },
      { id: "discord", icon: "discord", name: "Discord", does: "Serviço do próprio Discord, do qual os bots dependem", impact: "As entregas ficam na fila e são retomadas quando o Discord voltar." },
    ],
  },
  {
    title: "Na web",
    services: [
      { id: "dashboard", icon: "dashboard", name: "Dashboard", does: "O painel para cuidar da loja pelo navegador", impact: "O painel pode não abrir. As vendas no Discord não dependem dele." },
      { id: "marketplace", icon: "package", name: "Marketplace", does: "A vitrine pública em shopeasy.sale", impact: "A vitrine pode não abrir. As vendas no Discord não dependem dela." },
    ],
  },
  {
    title: "Por trás de tudo",
    services: [
      { id: "api", icon: "zap", name: "API", does: "Liga o bot, a dashboard e os pagamentos", impact: "Bot, dashboard e pagamentos podem falhar." },
      { id: "database", icon: "database", name: "Banco de dados", does: "Guarda lojas, produtos e pedidos", impact: "Bot, dashboard e pagamentos podem falhar." },
      { id: "redis", icon: "layers", name: "Cache e filas", does: "Sessões e tarefas agendadas", impact: "Logins e tarefas agendadas podem atrasar." },
      { id: "storage", icon: "drive", name: "Blob Storage", does: "Guarda as imagens e os arquivos das lojas", impact: "Imagens podem não carregar e envios de arquivo podem falhar." },
      { id: "canvas", icon: "image", name: "Gerador de imagens", does: "Monta os banners dos bots exclusivos", impact: "Banners novos podem demorar a aparecer." },
    ],
  },
]

export const ALL_SERVICES = SERVICE_GROUPS.flatMap((g) => g.services)

export const STATUS_LABEL: Record<ServiceStatus, string> = {
  up: "No ar",
  slow: "Instável",
  down: "Fora do ar",
  unknown: "Sem leitura",
}

const list = (names: string[]) => new Intl.ListFormat("pt-BR", { type: "conjunction" }).format(names)

/** `accent`: o trecho do título que recebe a cor do estado. */
export type Summary = { status: ServiceStatus; title: string; accent: string; detail: string }

/** Frase principal da página. "Tudo no ar" só quando todos foram lidos e estão no ar. */
export function summarize(services: StatusSnapshot["services"]): Summary {
  const named = (s: ServiceStatus) => ALL_SERVICES.filter((x) => services[x.id].status === s).map((x) => x.name)
  const down = named("down")
  const slow = named("slow")
  const unknown = named("unknown")

  if (down.length) {
    return {
      status: "down",
      title: down.length === 1 ? `${down[0]} fora do ar.` : `${down.length} serviços fora do ar.`,
      accent: "fora do ar",
      detail: slow.length ? `Fora do ar: ${list(down)}. Com instabilidade: ${list(slow)}.` : `Sem resposta agora: ${list(down)}.`,
    }
  }
  if (slow.length) return { status: "slow", title: "Instabilidade agora.", accent: "Instabilidade", detail: `Mais lento ou falhando em parte: ${list(slow)}.` }
  if (unknown.length) return { status: "unknown", title: "Nenhuma falha encontrada.", accent: "Nenhuma falha", detail: `Não conseguimos ler agora: ${list(unknown)}. Os outros serviços estão no ar.` }
  return { status: "up", title: "Tudo no ar.", accent: "no ar", detail: `Os ${ALL_SERVICES.length} serviços do ShopEasy responderam normalmente.` }
}
