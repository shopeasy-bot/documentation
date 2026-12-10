"use client"

import { useEffect, useState } from "react"

type Sale = { product: string; value: number; method: string }

/** Vendas de exemplo da loja fictícia usada na home (Pixel Store). */
const SALES: Sale[] = [
  { product: "Pacote de texturas Pro", value: 34.9, method: "PIX" },
  { product: "VIP mensal", value: 19.9, method: "PIX" },
  { product: "Skin pack Halloween", value: 12, method: "cartão" },
  { product: "1.000 Robux entrega rápida", value: 34, method: "PIX" },
  { product: "Cargo Apoiador", value: 9.9, method: "saldo da loja" },
  { product: "Pacote de texturas Pro (2x)", value: 69.8, method: "PIX" },
  { product: "Mapa de sobrevivência", value: 15, method: "cripto" },
]

const VISIBLE = 3
const START_TOTAL = 1180.6
const START_COUNT = 37
const brl = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })

/** Celular na tela de bloqueio recebendo avisos de venda do ShopEasy, um a cada poucos segundos. */
export function HeroPhone() {
  // Começa com duas vendas já na tela; o resto chega com o tempo.
  const [n, setN] = useState(2)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(VISIBLE)
      return
    }
    const id = setInterval(() => {
      if (!document.hidden) setN((x) => x + 1)
    }, 2600)
    return () => clearInterval(id)
  }, [])

  // Mais nova primeiro. A chave é o número da venda, então só a que chegou anima.
  const shown = Array.from({ length: Math.min(n, VISIBLE) }, (_, i) => {
    const seq = n - 1 - i
    return { seq, sale: SALES[seq % SALES.length], age: i }
  })
  let total = START_TOTAL
  for (let i = 0; i < n; i++) total += SALES[i % SALES.length].value

  return (
    <div className="phone" role="img" aria-label="Celular recebendo avisos de venda aprovada do ShopEasy">
      <div className="phone-screen" aria-hidden="true">
        <div className="phone-island" />
        <div className="phone-status"><span>14:02</span><span className="phone-sig"><i /><i /><i /><i /></span></div>
        <div className="phone-clock">
          <span>quarta-feira, 10 de dezembro</span>
          <b className="num">14:02</b>
        </div>
        <div className="phone-widget">
          <span className="pw-logo"><svg viewBox="400 215 1145 1500"><use href="#logo" /></svg></span>
          <span className="pw-text"><small>Hoje na Pixel Store</small><b className="num">{brl(total)}</b></span>
          <span className="pw-count num">{START_COUNT + n} vendas</span>
        </div>
        <ul className="phone-notifs">
          {shown.map(({ seq, sale, age }) => (
            <li key={seq} className="pn" data-age={age}>
              <span className="pn-ic"><svg viewBox="400 215 1145 1500"><use href="#logo" /></svg></span>
              <span className="pn-body">
                <span className="pn-head"><b>ShopEasy</b><time>{age === 0 ? "agora" : `há ${age * 3} min`}</time></span>
                <b className="pn-title num">Venda aprovada: {brl(sale.value)}</b>
                <span className="pn-text">{sale.product}</span>
                <span className="pn-method">pago com {sale.method}</span>
              </span>
            </li>
          ))}
        </ul>
        <div className="phone-home" />
      </div>
    </div>
  )
}
