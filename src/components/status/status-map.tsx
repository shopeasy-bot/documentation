import { ALL_SERVICES, type ServiceId, type ServiceInfo, type StatusSnapshot } from "@/lib/status"
import { ServiceIcon } from "./service-icon"

/** Posição de cada serviço, em % do quadro. À esquerda o que as pessoas usam; à direita o que sustenta. */
const NODES: { id: ServiceId; x: number; y: number }[] = [
  { id: "bot", x: 13, y: 11 },
  { id: "exclusiveBots", x: 13, y: 36 },
  { id: "dashboard", x: 13, y: 61 },
  { id: "marketplace", x: 13, y: 86 },
  { id: "database", x: 87, y: 11 },
  { id: "redis", x: 87, y: 36 },
  { id: "storage", x: 87, y: 61 },
  { id: "canvas", x: 87, y: 86 },
  { id: "discord", x: 50, y: 11 },
]
const HUB = { x: 50, y: 50 }

const info = (id: ServiceId) => ALL_SERVICES.find((s) => s.id === id) as ServiceInfo

/** Sempre desenhada no sentido do pedido: quem usa → API → quem sustenta. */
function wire({ x, y }: { x: number; y: number }) {
  if (x === HUB.x) return `M${HUB.x} ${HUB.y} L${x} ${y + 13}` // para antes do nome
  return x < HUB.x
    ? `M${x} ${y} C${x + 22} ${y} ${HUB.x - 20} ${HUB.y} ${HUB.x} ${HUB.y}`
    : `M${HUB.x} ${HUB.y} C${HUB.x + 20} ${HUB.y} ${x - 22} ${y} ${x} ${y}`
}

/** Mapa da plataforma com o estado de cada ligação. Decorativo para leitores de tela: a lista abaixo diz o mesmo. */
export function StatusMap({ services }: { services?: StatusSnapshot["services"] }) {
  return (
    <div className="st-map" aria-hidden="true">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        {NODES.map((n, i) => {
          // API fora do ar: nenhuma ligação está passando.
          const own = services?.[n.id].status
          const status = services?.api.status === "down" ? "down" : own
          return (
            <g key={n.id} data-status={status}>
              <path className="st-wire" d={wire(n)} />
              <path className="st-flow" d={wire(n)} style={{ animationDelay: `${i * -0.7}s` }} />
            </g>
          )
        })}
      </svg>
      {NODES.map((n) => {
        const s = info(n.id)
        return (
          <span className="st-node" key={n.id} data-status={services?.[n.id].status} style={{ left: `${n.x}%`, top: `${n.y}%` }}>
            <span className="st-node-ic"><ServiceIcon name={s.icon} /></span>
            <span className="st-node-name">{s.name}</span>
          </span>
        )
      })}
      <span className="st-node st-hub" data-status={services?.api.status} style={{ left: `${HUB.x}%`, top: `${HUB.y}%` }}>
        <span className="st-node-ic"><svg><use href="#logo" /></svg></span>
        <span className="st-node-name">API</span>
      </span>
    </div>
  )
}
