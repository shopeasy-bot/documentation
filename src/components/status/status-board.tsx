"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { Icon } from "@/components/site/icon"
import {
  HISTORY_SIZE, REFRESH_MS, SERVICE_GROUPS, STATUS_LABEL, summarize,
  type Incident, type ServiceId, type ServiceInfo, type ServiceReading, type ServiceStatus, type StatusSample, type StatusSnapshot,
} from "@/lib/status"
import { ServiceIcon } from "./service-icon"
import { StatusMap } from "./status-map"

const INCIDENT_NAME: Record<string, string> = { discord: "Discord", database: "Banco de dados", redis: "Cache e filas", api: "API" }

const dateTime = new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" })
const clock = new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit" })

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

const ms = (value: number) => `${value.toLocaleString("pt-BR")} ms`

/** Pede uma leitura nova a cada 15 s; com a aba escondida para, e ao voltar lê na hora. */
function useStatus() {
  const [last, setLast] = useState<StatusSnapshot | null>(null)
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
        setLast(next)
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

  return { last, failed }
}

/** Relógio próprio, para a contagem não redesenhar a página a cada segundo. */
function Ago({ at, prefix }: { at: string; prefix: string }) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])
  return <span className="num">{prefix} {ago(now - Date.parse(at))}</span>
}

function Title({ title, accent }: { title: string; accent: string }) {
  const [before, after] = title.split(accent)
  return <>{before}<em>{accent}</em>{after}</>
}

/** Um ponto por minuto. Com latência, a altura é o tempo de resposta; sem ela, todas iguais. */
function Chart({ history, id }: { history: StatusSample[]; id: ServiceId }) {
  const top = Math.max(400, ...history.map((h) => h.services[id].latencyMs ?? 0))
  const height = ({ status, latencyMs }: StatusSample["services"][ServiceId]) => {
    if (status === "down") return 100
    return typeof latencyMs === "number" ? 25 + (latencyMs / top) * 75 : 55
  }
  const empty = HISTORY_SIZE - history.length
  return (
    <span className="st-chart" aria-hidden="true">
      {Array.from({ length: HISTORY_SIZE }, (_, i) => {
        const sample = history[i - empty]
        if (!sample) return <i key={`vazio-${i}`} />
        const r = sample.services[id]
        const label = `${clock.format(new Date(sample.at))}: ${STATUS_LABEL[r.status]}${typeof r.latencyMs === "number" ? `, ${ms(r.latencyMs)}` : ""}`
        return <i key={sample.at} data-status={r.status} title={label} style={{ height: `${height(r)}%` }} />
      })}
    </span>
  )
}

function Measure({ reading }: { reading?: ServiceReading }) {
  if (reading?.lastSeenAt) return <Ago prefix="sinal" at={reading.lastSeenAt} />
  if (typeof reading?.latencyMs === "number") return <span className="num">{ms(reading.latencyMs)}</span>
  return null
}

function Service({ service, last }: { service: ServiceInfo; last: StatusSnapshot | null }) {
  const reading = last?.services[service.id]
  const trouble = reading?.status === "down" || reading?.status === "slow"
  return (
    <li className="st-row" data-status={reading?.status}>
      <span className="st-ic"><ServiceIcon name={service.icon} /></span>
      <span className="st-name">
        <b>{service.name}</b>
        <span>{trouble ? service.impact : service.does}</span>
      </span>
      <Chart history={last?.history ?? []} id={service.id} />
      <span className="st-now">
        <span className="st-state" data-status={reading?.status}>{reading ? STATUS_LABEL[reading.status] : "Verificando"}</span>
        <span className="st-measure"><Measure reading={reading} /></span>
      </span>
    </li>
  )
}

function Group({ title, last }: { title: string; last: StatusSnapshot | null }) {
  const group = SERVICE_GROUPS.find((g) => g.title === title)
  return (
    <section className="st-panel">
      <h2>{title}</h2>
      <ul>{group?.services.map((s) => <Service key={s.id} service={s} last={last} />)}</ul>
    </section>
  )
}

function Incidents({ incidents }: { incidents: Incident[] | null }) {
  if (!incidents) return <p className="st-empty">O registro não pôde ser carregado agora.</p>
  if (!incidents.length) return <p className="st-empty"><Icon name="circle-check" />Nenhuma queda registrada até agora.</p>
  return (
    <ul className="st-incidents">
      {incidents.map((i) => (
        <li key={`${i.service}-${i.startedAt}`} data-open={i.resolvedAt ? undefined : true}>
          <b>{INCIDENT_NAME[i.service] ?? i.service}</b>
          <time dateTime={i.startedAt}>{dateTime.format(new Date(i.startedAt))}</time>
          <span>{i.resolvedAt ? `Normalizado após ${duration(Date.parse(i.resolvedAt) - Date.parse(i.startedAt))}` : "Em andamento"}</span>
        </li>
      ))}
    </ul>
  )
}

export function StatusBoard() {
  const { last, failed } = useStatus()
  const summary = last ? summarize(last.services) : null
  const tone: ServiceStatus | "loading" = summary?.status ?? (failed ? "unknown" : "loading")

  return (
    <div className="st" data-tone={tone}>
      <section className="page-hero narrow st-hero">
        <div className="wrap">
          <div className="st-copy">
            <div aria-live="polite">
              <h1 className="display">
                {summary ? <Title {...summary} /> : failed ? "Não conseguimos verificar." : "Verificando os serviços…"}
              </h1>
              <p className="lead">
                {summary?.detail ?? (failed ? "A página vai tentar de novo sozinha em alguns segundos." : "A primeira leitura leva alguns segundos.")}
              </p>
            </div>
            {last && (
              <p className="st-checked">
                <span className="st-pulse" data-paused={failed || undefined} />
                {failed
                  ? <span>Sem conexão para atualizar. Tentando de novo.</span>
                  : <Ago key={last.checkedAt} prefix="Atualizado" at={last.checkedAt} />}
              </p>
            )}
          </div>
          <StatusMap services={last?.services} />
        </div>
      </section>

      <div className="page st-body">
        <div className="wrap">
          <div className="st-grid">
            <div className="st-col">
              <Group title="No Discord" last={last} />
              <Group title="Na web" last={last} />
            </div>
            <Group title="Por trás de tudo" last={last} />
          </div>
          <p className="st-note">Os gráficos mostram os últimos 30 minutos, com uma leitura por minuto. Quanto mais alta a barra, mais demorada foi a resposta.</p>

          <div className="st-foot">
            <section className="st-panel">
              <h2>Quedas registradas</h2>
              {last ? <Incidents incidents={last.incidents} /> : <p className="st-empty">Carregando…</p>}
            </section>
            <section className="st-panel st-help">
              <h2>Sua loja continua com problema?</h2>
              <p>Se está tudo no ar por aqui, pode ser algo na configuração da loja. A equipe ajuda a descobrir.</p>
              <Link className="btn btn-ghost" href="/support"><Icon name="headset" />Falar com o suporte</Link>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}
