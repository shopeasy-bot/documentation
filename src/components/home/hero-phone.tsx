"use client"

import { useEffect, useRef, useState } from "react"

type Sale = { product: string; value: number; method: string }

/** Vendas de exemplo da loja fictícia usada na home (Pixel Store). */
const SALES: Sale[] = [
  { product: "Pacote de texturas Pro", value: 34.9, method: "PIX" },
  { product: "VIP mensal", value: 19.9, method: "PIX" },
  { product: "Skin pack Halloween", value: 12, method: "cartão" },
  { product: "1.000 Robux entrega rápida", value: 34, method: "PIX" },
  { product: "Cargo Apoiador", value: 9.9, method: "saldo" },
  { product: "Pacote de texturas Pro (2x)", value: 69.8, method: "PIX" },
  { product: "Mapa de sobrevivência", value: 15, method: "cripto" },
]

const VISIBLE = 3
/** Profundidade da carcaça, em px (uma camada por px). */
const EDGE = Array.from({ length: 16 }, (_, i) => i + 1)
const EVERY_MS = 3000
const START_TOTAL = 1180.6
const START_COUNT = 37
const brl = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
const totalAfter = (n: number) => {
  let t = START_TOTAL
  for (let i = 0; i < n; i++) t += SALES[i % SALES.length].value
  return t
}

/** Logo do ShopEasy (símbolo do sprite, que já traz o próprio viewBox). */
const Logo = () => <svg aria-hidden="true"><use href="#logo" /></svg>

/**
 * Celular na tela de bloqueio recebendo avisos de venda do ShopEasy.
 * A cada venda: a ilha do topo expande com o valor, o aparelho vibra, a notificação desce com mola,
 * as antigas descem uma posição e o total do dia sobe contando. O aparelho flutua e inclina seguindo o mouse.
 */
export function HeroPhone() {
  const [n, setN] = useState(2)
  const [shownTotal, setShownTotal] = useState(() => totalAfter(2))
  const [still, setStill] = useState(false)
  const stageRef = useRef<HTMLDivElement>(null)
  const phoneRef = useRef<HTMLDivElement>(null)
  const totalRef = useRef(shownTotal)

  // Uma venda nova a cada poucos segundos (pausa com a aba escondida; parado para quem reduz movimento).
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setStill(true); return }
    const id = setInterval(() => { if (!document.hidden) setN((x) => x + 1) }, EVERY_MS)
    return () => clearInterval(id)
  }, [])

  // Total do dia sobe contando e o aparelho dá uma vibrada curta.
  useEffect(() => {
    const from = totalRef.current
    const to = totalAfter(n)
    if (from === to) return
    if (still) { totalRef.current = to; setShownTotal(to); return }
    phoneRef.current?.animate(
      [{ rotate: "0deg" }, { rotate: "-1.4deg" }, { rotate: "1.2deg" }, { rotate: "-.8deg" }, { rotate: "0deg" }],
      { duration: 420, easing: "ease-in-out", delay: 120 },
    )
    const start = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 900)
      const v = from + (to - from) * (1 - Math.pow(1 - p, 3))
      totalRef.current = v
      setShownTotal(v)
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [n, still])

  // Inclinação 3D seguindo o mouse sobre o hero.
  useEffect(() => {
    const stage = stageRef.current
    const area = stage?.closest(".hero") as HTMLElement | null
    if (!stage || !area || still || !window.matchMedia("(pointer: fine)").matches) return
    let raf = 0
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const r = stage.getBoundingClientRect()
        const x = (e.clientX - (r.left + r.width / 2)) / window.innerWidth
        const y = (e.clientY - (r.top + r.height / 2)) / window.innerHeight
        stage.style.setProperty("--mx", (x * 2).toFixed(3))
        stage.style.setProperty("--my", (y * 2).toFixed(3))
      })
    }
    const leave = () => { stage.style.setProperty("--mx", "0"); stage.style.setProperty("--my", "0") }
    area.addEventListener("pointermove", move)
    area.addEventListener("pointerleave", leave)
    return () => { area.removeEventListener("pointermove", move); area.removeEventListener("pointerleave", leave); cancelAnimationFrame(raf) }
  }, [still])

  // Mais nova em cima. Renderiza uma a mais, que sai descendo e sumindo.
  const items = Array.from({ length: Math.min(n, VISIBLE + 1) }, (_, i) => {
    const seq = n - 1 - i
    return { seq, sale: SALES[seq % SALES.length], age: i }
  })
  const latest = SALES[(n - 1) % SALES.length]

  return (
    <div ref={stageRef} className={`phone-stage${still ? " is-still" : ""}`}>
      <div className="phone-float">
        <div ref={phoneRef} className="phone" role="img" aria-label="Celular recebendo avisos de venda aprovada do ShopEasy">
          {/* Espessura: camadas da carcaça empilhadas para trás, para o aparelho ter lateral ao inclinar. */}
          {EDGE.map((z) => <span key={z} className="phone-edge" style={{ ["--z" as string]: z }} aria-hidden="true" />)}
          <span className="phone-btn phone-btn-power" aria-hidden="true" />
          <span className="phone-btn phone-btn-vol" aria-hidden="true" />
          <div className="phone-face">
          <div className="phone-screen" aria-hidden="true">
            <div className="phone-glow" key={`g${n}`} />
            <div className="phone-island" key={`i${n}`} data-pop={n > 2 || undefined}>
              <span className="pi-logo"><Logo /></span>
              <span className="pi-value num">+{brl(latest.value)}</span>
            </div>
            <div className="phone-status"><span>14:02</span><span className="phone-sig"><i /><i /><i /><i /></span></div>
            <div className="phone-clock">
              <span>quarta-feira, 10 de dezembro</span>
              <b className="num">14:02</b>
            </div>
            <div className="phone-widget">
              <span className="pw-logo"><Logo /></span>
              <span className="pw-text"><small>Hoje na Pixel Store</small><b className="num">{brl(shownTotal)}</b></span>
              <span className="pw-count num" key={`c${n}`}>{START_COUNT + n} vendas</span>
            </div>
            <ul className="phone-notifs">
              {items.map(({ seq, sale, age }) => (
                <li key={seq} className="pn" data-age={age} data-leaving={age >= VISIBLE || undefined} style={{ ["--i" as string]: Math.min(age, VISIBLE) }}>
                  <span className="pn-ic"><Logo /></span>
                  <span className="pn-body">
                    <span className="pn-head"><b>ShopEasy</b><time>{age === 0 ? "agora" : `há ${age * 3} min`}</time></span>
                    <b className="pn-title">Venda aprovada</b>
                    <span className="pn-text">{sale.product}</span>
                  </span>
                  <span className="pn-side">
                    <b className="num">{brl(sale.value)}</b>
                    <small>{sale.method}</small>
                  </span>
                </li>
              ))}
            </ul>
            <div className="phone-dock">
              <span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6c0 2-2 2-2 4v10a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V10c0-2-2-2-2-4V2h12z" /><path d="M6 6h12M12 12v2" /></svg></span>
              <span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" /><circle cx="12" cy="13" r="3" /></svg></span>
            </div>
            <div className="phone-home" />
          </div>
          </div>
        </div>
      </div>
      <div className="phone-shadow" aria-hidden="true" />
    </div>
  )
}
