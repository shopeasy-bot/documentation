"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import {
  REFRESH_MS, SERVICE_GROUPS, STATUS_LABEL, summarize,
  type Incident, type ServiceId, type ServiceReading, type ServiceStatus, type StatusSnapshot,
} from "@/lib/status"

/** Leituras guardadas enquanto a página está aberta (30 × 15 s = 7 min e meio). */
const HISTORY = 30

const INCIDENT_NAME: Record<string, string> = { discord: "Discord", database: "Banco de dados", redis: "Cache e filas", api: "API" }

const dateTime = new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" })

function ago(ms: number) {
  const s = Math.max(0, Math.round(ms / 1000))
  if (s < 60) return `há ${s} s`
  const m = Math.floor(s / 60)
  if (m < 60) return `há ${m} min`
  return m < 2880 ? `há ${Math.floor(m / 60)} h` : `há ${Math.floor(m / 1440)} dias`
}

function duration(ms: number) {
  const m = Math.round(ms / 60_000)
  if (m < 1) return "menos de 1 min"
  if (m < 60) return `${m} min`
  return m % 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m / 60} h`
}

/** Pede uma leitura nova a cada 15 s; com a aba escondida para, e ao voltar lê na hora. */
function useStatus() {
  const [history, setHistory] = useState<StatusSnapshot[]>([])
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined
    let controller: AbortController | null = null
    let stopped = false

    const load = async () => {
      clearTimeout(timer)
      controller?.abort()
      const current = new AbortController()
      controller = current
      try {
        const res = await fetch("/api/status", { cache: "no-store", signal: current.signal })
        if (!res.ok) throw new Error(String(res.status))
        const next: StatusSnapshot = await res.json()
        if (current.signal.aborted) return
        setHistory((h) => (h.at(-1)?.checkedAt === next.checkedAt ? h : [...h, next].slice(-HISTORY)))
        setFailed(false)
      } catch {
        if (current.signal.aborted) return
        setFailed(true)
      }
      if (!stopped && !document.hidden) timer = setTimeout(load, REFRESH_MS)
    }
    const onVisibility = () => (document.hidden ? clearTimeout(timer) : void load())

    void load()
    document.addEventListener("visibilitychange", onVisibility)
    return () => {
      stopped = true
      clearTimeout(timer)
      controller?.abort()
      document.removeEventListener("visibilitychange", onVisibility)
    }
  }, [])

  return { history, failed }
}

/** Relógio próprio, para a contagem não redesenhar a lista a cada segundo. */
function Ago({ at, prefix }: { at: string; prefix: string }) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])
  return <span className="num">{prefix} {ago(now - Date.parse(at))}</span>
}

function Strip({ history, id }: { history: StatusSnapshot[]; id: ServiceId }) {
  const empty = HISTORY - history.length
  return (
    <span className="st-strip" aria-hidden="true">
      {Array.from({ length: HISTORY }, (_, i) => {
        const snap = history[i - empty]
        return <i key={snap?.checkedAt ?? `vazio-${i}`} data-status={snap?.services[id].status} />
      })}
    </span>
  )
}

function Measure({ reading }: { reading?: ServiceReading }) {
  if (reading?.lastSeenAt) return <Ago prefix="sinal" at={reading.lastSeenAt} />
  if (typeof reading?.latencyMs === "number") return <span className="num">{reading.latencyMs.toLocaleString("pt-BR")} ms</span>
  return null
}

function Incidents({ incidents }: { incidents: Incident[] | null }) {
  if (!incidents) return <p className="muted">O histórico não pôde ser carregado agora.</p>
  if (!incidents.length) return <p className="muted">Nenhuma queda registrada nos últimos 30 dias.</p>
  return (
    <ul className="st-incidents">
      {incidents.map((i) => (
        <li key={`${i.service}-${i.startedAt}`}>
          <b>{INCIDENT_NAME[i.service] ?? i.service}</b>
          <time dateTime={i.startedAt}>{dateTime.format(new Date(i.startedAt))}</time>
          {i.resolvedAt
            ? <span className="muted">Normalizado após {duration(Date.parse(i.resolvedAt) - Date.parse(i.startedAt))}</span>
            : <span className="st-state" data-status="down">Em andamento</span>}
        </li>
      ))}
    </ul>
  )
}

export function StatusBoard() {
  const { history, failed } = useStatus()
  const last = history.at(-1)
  const summary = last ? summarize(last.services) : null
  const tone: ServiceStatus | "loading" = failed && !last ? "unknown" : summary?.status ?? "loading"

  return (
    <>
      <section className="page-hero narrow st-hero" data-status={tone}>
        <div className="wrap">
          <div aria-live="polite">
            <h1 className="display">{summary?.title ?? (failed ? "Não conseguimos verificar." : "Verificando os serviços…")}</h1>
            <p className="lead">
              {summary?.detail ?? (failed ? "A página vai tentar de novo sozinha em alguns segundos." : "A primeira leitura leva alguns segundos.")}
            </p>
          </div>
          {last && (
            <p className="st-checked">
              <span className="st-pulse" data-paused={failed || undefined} />
              <Ago key={last.checkedAt} prefix="Última leitura" at={last.checkedAt} />
              {failed && <span>Sem conexão para atualizar. Tentando de novo.</span>}
            </p>
          )}
        </div>
      </section>

      <section className="page">
        <div className="wrap st-body">
          {SERVICE_GROUPS.map((group) => (
            <div className="st-group" key={group.title}>
              <h2>{group.title}</h2>
              <ul>
                {group.services.map((s) => {
                  const reading = last?.services[s.id]
                  const trouble = reading?.status === "down" || reading?.status === "slow"
                  return (
                    <li className="st-row" key={s.id}>
                      <div className="st-name">
                        <b>{s.name}</b>
                        <span className="muted">{trouble ? s.impact : s.does}</span>
                      </div>
                      <Strip history={history} id={s.id} />
                      <span className="st-measure"><Measure reading={reading} /></span>
                      <span className="st-state" data-status={reading?.status}>{reading ? STATUS_LABEL[reading.status] : "Verificando"}</span>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
          <p className="st-note muted">Cada barra é uma leitura feita desde que você abriu a página, uma a cada 15 segundos.</p>

          {last && (
            <div className="st-group st-history">
              <h2>Últimos 30 dias</h2>
              <Incidents incidents={last.incidents} />
            </div>
          )}

          <p className="st-help">Está tudo no ar e a sua loja continua com problema? <Link href="/support">Fale com o suporte</Link></p>
        </div>
      </section>
    </>
  )
}
