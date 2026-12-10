import type { Metadata } from "next"
import { PageHero } from "@/components/site/site-shell"
import { Icon } from "@/components/site/icon"

export const metadata: Metadata = {
  title: "Wallet - ShopEasy",
  description: "Carteira ShopEasy: receba por PIX sem contratar um gateway, acompanhe o saldo e saque pelo próprio bot no Discord.",
  openGraph: {
    title: "Wallet - ShopEasy",
    description: "Carteira ShopEasy: receba por PIX sem contratar um gateway, acompanhe o saldo e saque pelo próprio bot no Discord.",
    url: `${process.env.NEXT_PUBLIC_SITE_URL}/wallet`,
  },
  twitter: {
    title: "Wallet - ShopEasy",
    description: "Carteira ShopEasy: receba por PIX sem contratar um gateway, acompanhe o saldo e saque pelo próprio bot no Discord.",
  },
}

// Conferido em content/docs/bot/pagamentos.mdx (seção Carteira ShopEasy).
const STEPS = [
  { title: "Abra a carteira", text: "Use /carteira no seu servidor ou na DM do bot e entre com a sua conta do Discord." },
  { title: "Vincule o gateway", text: "Conecte a carteira ao gateway parceiro e gere a chave de API da carteira." },
  { title: "Ative no pagamento", text: "Em /pagamento configurar, escolha Carteira e cole a chave. Pronto: a loja recebe por PIX." },
]

export default function WalletPage() {
  return (
    <main>
      <PageHero
        title="Receba por PIX sem contratar um gateway."
        lead="A Carteira ShopEasy guarda o que a sua loja vende. Você acompanha o saldo e pede o saque pelo próprio bot, no Discord. Funciona no plano grátis."
      >
        <div className="hero-actions">
          <a className="btn btn-ink btn-lg" href="/docs/pagamentos#carteira-shopeasy"><Icon name="book" />Ver o passo a passo</a>
          <a className="link" href="/invite">Adicionar o bot</a>
        </div>
      </PageHero>

      <section className="page">
        <div className="wrap split">
          <div>
            <h2 className="section-title">Ativar leva três passos</h2>
            <ol className="steps-row stack">
              {STEPS.map((s, i) => (
                <li key={s.title}><span className="cond num">{i + 1}</span><b>{s.title}</b><p className="muted">{s.text}</p></li>
              ))}
            </ol>
          </div>
          <div className="aside">
            <div className="dc wallet-card">
              <div className="dc-msg">
                <div className="dc-avatar"><svg style={{ color: "var(--mint)" }}><use href="#logo" /></svg></div>
                <div>
                  <div className="dc-head"><span className="dc-name">ShopEasy</span><span className="dc-app">✓ APP</span><span className="dc-time">Hoje às 09:12</span></div>
                  <div className="dc-container">
                    <h4>Sua carteira</h4>
                    <p className="dc-small">Configure e gerencie sua carteira de pagamentos</p>
                    <div className="sep"></div>
                    <div className="wallet-num num">R$ 1.284,50</div>
                    <div className="dc-small">Saldo disponível</div>
                    <div className="dc-row"><span className="dc-btn green">Sacar</span><span className="dc-btn">Histórico de saques</span></div>
                  </div>
                </div>
              </div>
            </div>
            <ul className="check-list">
              <li><Icon name="check" />Saque por PIX a partir de R$ 5,00. O saque retira todo o saldo disponível.</li>
              <li><Icon name="check" />Taxa do gateway parceiro: 3% + R$ 0,30 por transação, como informado no bot.</li>
              <li><Icon name="check" />Você ativa e desativa a carteira quando quiser.</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  )
}
