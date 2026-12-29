/* eslint-disable @next/next/no-img-element */
import { ArrowRight, QrCode, Wallet } from "lucide-react"
import type { ReactNode } from "react"
import { Reveal, RevealGroup, RevealItem } from "../motion"
import { SectionHead } from "../section-head"

type Gateway = { name: string; method: string; plan: string; logo: ReactNode; soon?: boolean }

const img = (src: string, cls = "") => <span className={`lp-logo ${cls}`}><img src={src} alt="" /></span>

const GATEWAYS: Gateway[] = [
  { name: "Mercado Pago", method: "PIX", plan: "Profissional", logo: img("/brand/logos/mercadopago.svg") },
  { name: "Efí Bank", method: "PIX", plan: "Profissional", logo: img("/brand/logos/efi.svg") },
  { name: "PagSeguro", method: "PIX", plan: "Completo", logo: img("/brand/logos/pagseguro.svg", "dark") },
  { name: "Asaas", method: "PIX", plan: "Completo", logo: img("/brand/logos/asaas.png", "full") },
  { name: "MisticPay", method: "PIX", plan: "Essencial", logo: img("/brand/logos/misticpay.png", "full") },
  { name: "PushinPay", method: "PIX", plan: "Essencial", logo: img("/brand/logos/pushinpay.png", "full") },
  { name: "Bravex Pay", method: "PIX", plan: "Essencial", logo: <span className="lp-logo icon"><QrCode className="ic" aria-hidden="true" /></span> },
  { name: "Stripe", method: "Cartão de crédito", plan: "Completo", logo: img("/brand/logos/stripe.svg") },
  { name: "NOWPayments", method: "Bitcoin e cripto", plan: "Completo", logo: img("/brand/logos/nowpayments.svg", "dark") },
  { name: "Cryptomus", method: "Bitcoin e cripto", plan: "Completo", logo: img("/brand/logos/cryptomus-mark.svg") },
  { name: "ShopEasy Wallet", method: "PIX", plan: "Profissional", logo: <span className="lp-logo mark"><svg aria-hidden="true"><use href="#logo" /></svg></span> },
  { name: "PIX manual", method: "Pelo comprovante", plan: "Grátis", logo: img("/brand/logos/pix.svg") },
  { name: "Saldo da loja", method: "Créditos do cliente", plan: "Profissional", logo: <span className="lp-logo icon"><Wallet className="ic" aria-hidden="true" /></span> },
  { name: "PurinCash", method: "PIX", plan: "em breve", soon: true, logo: img("/brand/logos/purincash.png", "full") },
]

/** Home — pagamentos: 0% de comissão, os gateways aceitos e a ShopEasy Wallet para quem ainda não tem conta. */
export function PaymentsSection() {
  return (
    <section className="lp-pay" id="pagamentos" aria-labelledby="pay-title">
      <div className="wrap">
        <SectionHead id="pay-title" title={<>Receba pelo gateway<br /> que você já usa.</>}
          text={<>Conecte sua conta e o dinheiro cai direto nela. <b>O ShopEasy não fica com nenhuma porcentagem</b>: você paga só a taxa do seu gateway.</>} />

        <RevealGroup as="ul" className="lp-gw">
          {GATEWAYS.map((g) => (
            <RevealItem as="li" key={g.name} className={g.soon ? "soon" : undefined}>
              {g.logo}
              <b>{g.name}</b>
              <span>{g.method}</span>
              <em>{g.soon ? "em breve" : g.plan === "Grátis" ? "Plano grátis" : `A partir do ${g.plan}`}</em>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal className="lp-wallet">
          <div className="lp-zero" aria-label="0% de comissão do ShopEasy">
            <span className="num">0%</span>
            <p>de comissão do ShopEasy em qualquer plano.</p>
          </div>
          <div className="lp-wallet-copy">
            <h3>Ainda não tem gateway?</h3>
            <p>Use a <b>ShopEasy Wallet</b>: ela recebe por PIX e você saca para a sua conta. A partir do plano Profissional.</p>
            <a className="lp-more" href="/wallet">Conhecer a ShopEasy Wallet<ArrowRight className="ic" aria-hidden="true" /></a>
          </div>
          <div className="lp-wallet-shot dc" aria-hidden="true">
            <div className="dc-msg">
              <div className="dc-avatar"><svg style={{ color: "var(--mint)" }}><use href="#logo" /></svg></div>
              <div>
                <div className="dc-head"><span className="dc-name">ShopEasy</span><span className="dc-app">✓ APP</span><span className="dc-time">Hoje às 09:12</span></div>
                <div className="dc-container">
                  <h4>Sua carteira</h4>
                  <div className="wallet-num num">R$ 1.284,50</div>
                  <div className="dc-small">Saldo disponível</div>
                  <div className="dc-row"><span className="dc-btn green">Sacar por PIX</span><span className="dc-btn">Histórico</span></div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
