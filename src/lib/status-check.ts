import { dashboardUrl } from "./site"
import type { Incident, ServiceReading, ServiceStatus, StatusSnapshot } from "./status"

const TIMEOUT_MS = 5_000
const SLOW_AFTER_MS = 3_000
/** Uma leitura vale para todos os visitantes por este tempo: muitas abas abertas não viram carga nos serviços. */
const CACHE_MS = 10_000

const STATUSES: ServiceStatus[] = ["up", "slow", "down", "unknown"]
const UNKNOWN: ServiceReading = { status: "unknown" }

async function request(url: string): Promise<{ res: Response; latencyMs: number } | null> {
  const start = performance.now()
  try {
    const res = await fetch(url, { cache: "no-store", redirect: "manual", signal: AbortSignal.timeout(TIMEOUT_MS) })
    return { res, latencyMs: Math.round(performance.now() - start) }
  } catch {
    return null
  }
}

/** Uma falha isolada não conta: só é "fora do ar" quando a segunda tentativa também falha. */
async function requestTwice(url: string) {
  const first = await request(url)
  if (first && first.res.status < 500) return first
  await first?.res.body?.cancel().catch(() => undefined)
  return request(url)
}

function reading(hit: Awaited<ReturnType<typeof request>>): ServiceReading {
  if (!hit || hit.res.status >= 500) return { status: "down", latencyMs: null }
  return { status: hit.latencyMs > SLOW_AFTER_MS ? "slow" : "up", latencyMs: hit.latencyMs }
}

async function probe(url: string): Promise<ServiceReading> {
  const hit = await requestTwice(url)
  await hit?.res.body?.cancel().catch(() => undefined)
  return reading(hit)
}

async function readJson(hit: Awaited<ReturnType<typeof request>>): Promise<Record<string, any> | null> {
  if (!hit?.res.ok) return null
  return hit.res.json().catch(() => null)
}

/** Aceita só o formato esperado: uma API antiga ou com erro vira "sem leitura". */
function fromApi(value: any): ServiceReading {
  if (!STATUSES.includes(value?.status)) return UNKNOWN
  return {
    status: value.status,
    latencyMs: typeof value.latencyMs === "number" ? value.latencyMs : null,
    lastSeenAt: typeof value.lastSeenAt === "string" ? value.lastSeenAt : null,
  }
}

async function check(): Promise<StatusSnapshot> {
  const apiUrl = process.env.API_URL?.replace(/\/+$/, "")
  const [health, details, dashboard, marketplace, canvas] = await Promise.all([
    apiUrl ? requestTwice(`${apiUrl}/health`) : null,
    apiUrl ? request(`${apiUrl}/health/services`) : null,
    probe(dashboardUrl),
    probe("https://shopeasy.sale"),
    probe("https://canvas.shopeasy.site/health"),
  ])
  const [base, more] = await Promise.all([readJson(health), readJson(details)])

  return {
    checkedAt: new Date().toISOString(),
    services: {
      api: apiUrl ? reading(health) : UNKNOWN,
      database: fromApi(base?.services?.database),
      redis: fromApi(base?.services?.redis),
      bot: fromApi(more?.services?.bot),
      exclusiveBots: fromApi(more?.services?.exclusiveBots),
      discord: fromApi(more?.services?.discord),
      storage: fromApi(more?.services?.storage),
      dashboard,
      marketplace,
      canvas,
    },
    incidents: Array.isArray(more?.incidents) ? (more.incidents as Incident[]) : null,
  }
}

let cached: { value: StatusSnapshot; expiresAt: number } | null = null
let running: Promise<StatusSnapshot> | null = null

export async function getStatus(): Promise<StatusSnapshot> {
  if (cached && cached.expiresAt > Date.now()) return cached.value
  running ??= check()
    .then((value) => {
      cached = { value, expiresAt: Date.now() + CACHE_MS }
      return value
    })
    .finally(() => { running = null })
  return running
}
