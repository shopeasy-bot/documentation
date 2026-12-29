"use client"

import { type CSSProperties, useEffect, useRef, useState } from "react"
import { VERIFY_PAGE_DEFAULTS, type VerifyResult, type VerifyStatus } from "@/lib/verify-result"
import { verifyTheme } from "@/lib/verify-theme"
import { VERIFY_FONTS, verifyFonts } from "./fonts"
import s from "./verified.module.css"

const AMBER = "#ffb02e"
const RED = "#ff7a70"

/** `at`: etapa em que parou (0 = Conectar, 1 = Autorizar). */
const ERRORS: Record<Exclude<VerifyStatus, "ok">, { at: number; tone: string; title: string; lead: string; next?: string }> = {
  denied: {
    at: 1,
    tone: AMBER,
    title: "Você cancelou a verificação",
    lead: "Nada foi autorizado e a sua conta continua como estava.",
    next: "Para liberar o acesso, comece de novo e clique em Autorizar.",
  },
  invalid_state: {
    at: 0,
    tone: AMBER,
    title: "Este link já venceu",
    lead: "Cada link serve uma vez só e dura 10 minutos.",
    next: "Volte ao servidor e clique em Verificar para abrir um link novo.",
  },
  exchange_failed: {
    at: 1,
    tone: RED,
    title: "O Discord não confirmou",
    lead: "A autorização chegou, mas o Discord não concluiu o processo.",
    next: "Espere alguns instantes e tente de novo. Se continuar, avise a equipe do servidor.",
  },
  not_configured: {
    at: 0,
    tone: AMBER,
    title: "A verificação ainda não está pronta",
    lead: "Falta a equipe do servidor terminar a configuração.",
    next: "Avise a equipe. Não há nada para corrigir na sua conta.",
  },
  unavailable: {
    at: 0,
    tone: AMBER,
    title: "A verificação está desligada",
    lead: "A equipe do servidor desativou a verificação no momento.",
    next: "Avise a equipe. Não há nada para corrigir na sua conta.",
  },
}

/** A verificação já terminou quando a página abre: as etapas só contam o que aconteceu. */
const STEPS = [
  { label: "Conectar", status: "Conectando ao Discord", ms: 900, fill: 0.3 },
  { label: "Autorizar", status: "Enviando a sua autorização", ms: 1700, fill: 0.87 },
  { label: "Concluído", status: "Liberando o seu acesso", ms: 1100, fill: 1 },
] as const

const LOGO = "M970 225 1535 550V770L1322 893 1295 868V685L970 497 680 665 1530 1150V1380L970 1705 405 1380V1175L615 1050 645 1075V1260L970 1447 1260 1280 410 790V550Z"
/** Linha central da fita do "S": o traço grosso sobre ela revela o verde de ponta a ponta. */
const RIBBON = "M1415 880V617L970 361 530 612V728L1405 1222V1318L970 1576 525 1318V1060"

type Phase = "load" | "ok" | "fail"
type Mark = "" | "now" | "past" | "bad"

export function VerifyCard({ status, result }: { status: VerifyStatus; result: VerifyResult | null }) {
  const [phase, setPhase] = useState<Phase>("load")
  const [marks, setMarks] = useState<Mark[]>(["", "", ""])
  const [step, setStep] = useState(-1)
  const card = useRef<HTMLDivElement>(null)
  const title = useRef<HTMLHeadingElement>(null)

  const error = status === "ok" ? null : ERRORS[status]
  const stopAt = error?.at ?? -1
  const guild = result?.guild ?? null
  const page = { ...VERIFY_PAGE_DEFAULTS, ...result?.page }
  const effects = page.showEffects
  const theme = verifyTheme(page)
  const banner = page.bannerUrl || guild?.bannerUrl
  const discordUrl = guild ? `https://discord.com/channels/${guild.id}${!error && page.channelId ? `/${page.channelId}` : ""}` : "https://discord.com/channels/@me"
  const retryUrl = error ? result?.retryUrl : null
  const lead = result?.roleGranted ? "Seu acesso foi liberado e o cargo já está na sua conta." : "Seu acesso foi liberado. Pode voltar para o Discord."

  useEffect(() => {
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches
    let alive = true
    const wait = (ms: number) => new Promise((done) => setTimeout(done, calm ? 0 : ms))
    const mark = (i: number, value: Mark) => setMarks((list) => list.map((m, j) => (j === i ? value : m)))

    async function play() {
      await wait(400)
      for (const [i, current] of STEPS.entries()) {
        if (!alive) return
        mark(i, "now")
        setStep(i)
        await wait(current.ms)
        if (!alive) return
        mark(i, i === stopAt ? "bad" : "past")
        if (i === stopAt) break
      }
      if (stopAt < 0) await wait(200)
      if (!alive) return
      if (stopAt < 0 && effects && !calm && card.current) burst(card.current)
      setPhase(stopAt < 0 ? "ok" : "fail")
      title.current?.focus({ preventScroll: true })
    }
    play()
    return () => {
      alive = false
    }
  }, [stopAt, effects])

  const style = {
    "--fill": theme.fill,
    "--on-fill": theme.onFill,
    "--accent": theme.accent,
    "--on-accent": theme.onAccent,
    "--card-bg": theme.card,
    "--ink": theme.onCard,
    "--button": theme.button,
    "--on-button": theme.onButton,
    "--card-button": theme.cardButton,
    "--on-card-button": theme.onCardButton,
    "--page-bg": theme.background,
    "--on-page": theme.onBackground,
    "--font": VERIFY_FONTS[page.font] ?? VERIFY_FONTS.archivo,
    "--tone": error?.tone ?? theme.accent,
    "--done": step < 0 ? 0 : STEPS[step]?.fill,
  } as CSSProperties

  return (
    <main
      className={`${s.page} ${verifyFonts}`}
      data-phase={phase}
      data-finish={page.finish}
      data-corners={page.corners}
      data-font={page.font}
      data-effects={effects ? "on" : "off"}
      data-banner={page.showBanner ? "on" : "off"}
      data-photo={page.backgroundUrl ? "on" : "off"}
      style={style}
    >
      <noscript>
        <style>{"#verify-send{display:none!important}#verify-result{opacity:1!important;visibility:visible!important;transform:none!important}"}</style>
      </noscript>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {page.backgroundUrl && <img className={s.photo} src={page.backgroundUrl} alt="" referrerPolicy="no-referrer" />}
      {page.showBrand && (
        <a className={s.brand} href="/" aria-label="ShopEasy, início">
          <svg aria-hidden="true"><use href="#logo" /></svg>ShopEasy
        </a>
      )}
      <div className={s.card} ref={card}>
        <div className={s.inner}>
          <div className={s.flood} aria-hidden="true">
            {page.watermark === "shopeasy" && <svg><use href="#logo" /></svg>}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {page.watermark === "store" && guild?.iconUrl && <img src={guild.iconUrl} alt="" referrerPolicy="no-referrer" />}
          </div>
          {page.showBanner && (
            <div className={s.banner} aria-hidden="true">
              {page.watermark === "shopeasy" && <svg><use href="#logo" /></svg>}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {banner && <img src={banner} alt="" referrerPolicy="no-referrer" />}
            </div>
          )}
          <div className={s.body}>
            <div className={s.head}>
              <div className={s.icon} aria-hidden="true"><GuildIcon guild={guild} /></div>
              <h1>{guild?.name ?? "Verificação"}</h1>
              {page.showSteps && <ol className={s.steps}>
                {STEPS.map((item, i) => (
                  <li key={item.label} data-s={marks[i]}>
                    <span className={s.dot}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={marks[i] === "bad" ? "M7 7l10 10M17 7 7 17" : "m6 12.5 4 4 8-9"} /></svg></span>
                    {item.label}
                  </li>
                ))}
              </ol>}
            </div>
            <div className={s.stage}>
              <div className={s.send} id="verify-send">
                {page.loader === "ring" ? (
                  <svg className={s.ring} viewBox="0 0 100 100" aria-hidden="true">
                    <circle cx="50" cy="50" r="44" /><circle className={s.fill} pathLength="1" cx="50" cy="50" r="44" />
                  </svg>
                ) : page.loader === "store" && guild ? (
                  <div className={s.store} aria-hidden="true">
                    <div className={s.storeBase}><GuildIcon guild={guild} /></div>
                    <div className={s.storeFill}><GuildIcon guild={guild} /></div>
                  </div>
                ) : (
                  <Ribbon />
                )}
                <p className={s.status} role="status">{step < 0 ? "" : STEPS[step]?.status}</p>
              </div>
              <div className={s.result} id="verify-result">
                <h2 ref={title} tabIndex={-1}>{error ? error.title : page.title || "Você está verificado!"}</h2>
                <p className={s.lead}>{error ? error.lead : page.message || lead}</p>
                {error?.next && <p className={s.next}>{error.next}</p>}
                {!error && page.showSummary && result?.user && (
                  <dl>
                    <div><dt>Conta</dt><dd>{result.user.name}</dd></div>
                    <div>{result.roleGranted ? <><dt>Cargo</dt><dd>Recebido</dd></> : <><dt>Acesso</dt><dd>Liberado</dd></>}</div>
                  </dl>
                )}
                <div className={s.actions}>
                  {retryUrl && <a className={`${s.btn} ${s.main}`} href={retryUrl}>Verificar de novo</a>}
                  <a className={retryUrl ? s.btn : `${s.btn} ${s.main}`} href={discordUrl}>
                    <svg aria-hidden="true"><use href="#discord" /></svg>{(!error && page.buttonLabel) || "Voltar ao Discord"}
                  </a>
                </div>
                {!error && (
                  <details>
                    <summary>O que você autorizou</summary>
                    <ul>
                      <li><b>Ver o seu perfil:</b> nome, foto e ID. Sem e-mail e sem senha.</li>
                      <li><b>Ver a lista dos seus servidores:</b> suas mensagens não aparecem.</li>
                      <li><b>Adicionar você a servidores:</b> a loja pode trazer você de volta ou levar para outro servidor dela.</li>
                    </ul>
                    <p>Para remover, abra no Discord Configurações do usuário › Aplicativos autorizados.</p>
                  </details>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

function GuildIcon({ guild }: { guild: VerifyResult["guild"] }) {
  // eslint-disable-next-line @next/next/no-img-element
  if (guild?.iconUrl) return <img src={guild.iconUrl} alt="" referrerPolicy="no-referrer" />
  return guild ? <span>{[...guild.name.trim()][0]?.toUpperCase() ?? "?"}</span> : <span><svg><use href="#logo" /></svg></span>
}

function Ribbon() {
  return (
    <svg className={s.rib} viewBox="400 215 1145 1500" aria-hidden="true">
      <defs>
        <linearGradient id="verify-g" x1="0" y1="0" x2="1" y2="1">
          <stop className={s.hi} /><stop offset=".5" className={s.mid} /><stop offset="1" className={s.lo} />
        </linearGradient>
        <mask id="verify-m" maskUnits="userSpaceOnUse" x="380" y="200" width="1190" height="1530">
          <path className={s.fill} pathLength="1" d={RIBBON} fill="none" stroke="#fff" strokeWidth="370" strokeLinejoin="round" />
        </mask>
        <clipPath id="verify-c"><path d={LOGO} /></clipPath>
      </defs>
      <path className={s.base} d={LOGO} />
      <g className={s.lit}>
        <g mask="url(#verify-m)">
          <path d={LOGO} fill="url(#verify-g)" />
          <g clipPath="url(#verify-c)"><path className={s.gleam} pathLength="1" d={RIBBON} fill="none" stroke="#fff" strokeWidth="370" /></g>
        </g>
      </g>
    </svg>
  )
}

/** Pedaços da fita voando quando conclui. */
function burst(card: HTMLElement) {
  const total = 34
  for (let i = 0; i < total; i++) {
    const piece = document.createElement("i")
    const angle = (i / total) * Math.PI * 2 + Math.random() * 0.3
    const far = 260 + Math.random() * 240
    piece.className = s.shard ?? ""
    piece.style.background = ["var(--accent)", "color-mix(in srgb, var(--accent) 65%, #fff)", "#fff"][i % 3] ?? ""
    card.append(piece)
    piece.animate(
      [
        { transform: "scale(.4)", opacity: 1 },
        { opacity: 1, offset: 0.6 },
        { transform: `translate(${Math.cos(angle) * far}px, ${Math.sin(angle) * far + 60}px) rotate(${Math.random() * 540}deg) scale(${0.7 + Math.random()})`, opacity: 0 },
      ],
      { duration: 1300 + Math.random() * 700, easing: "cubic-bezier(.1,.7,.3,1)" },
    ).onfinish = () => piece.remove()
  }
}
