import Link from "next/link"
import type { Metadata } from "next"
import settings from "@/../settings.json"
import { PageHero } from "@/components/site/site-shell"
import { Icon } from "@/components/site/icon"
import { LADDER } from "@/lib/plan-ladder"

const title = "Planos - ShopEasy"
const description = "Comece grátis e assine quando quiser mais recursos. Planos a partir de R$ 4,90 por mês, sem porcentagem do ShopEasy sobre as suas vendas."

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, url: `${process.env.NEXT_PUBLIC_SITE_URL}/plans` },
  twitter: { title, description },
}

const STEPS = [
  { title: "Escolha o plano", text: "Comece no Básico, sem pagar nada, ou assine o plano que encaixa na sua loja." },
  { title: "Adicione o bot", text: "O ShopEasy entra no seu servidor e o guia de primeiros passos aparece na hora." },
  { title: "Comece a vender", text: "Cadastre um produto, escolha como receber e publique o painel com o botão Comprar." },
]

const FAQS = [
  { q: "Posso começar de graça mesmo?", a: "Sim. O plano Básico não tem mensalidade, prazo nem limite de vendas." },
  { q: "O ShopEasy fica com uma parte das vendas?", a: "Não cobramos porcentagem sobre as suas vendas, em nenhum plano. O gateway que você escolher cobra a taxa dele." },
  { q: "Como pago o plano?", a: "Por PIX ou cartão de crédito, mês a mês. Você pode cancelar quando quiser, sem multa nem fidelidade." },
  { q: "O que é o bot exclusivo do plano Completo?", a: "Um bot com o nome, o avatar e o status da sua loja, só para o seu servidor. É nele que roda o atendimento com IA." },
  { q: "Preciso saber programar?", a: "Não. Tudo é configurado por comandos e menus no Discord, ou pela dashboard." },
  { q: "Posso mudar de plano depois?", a: "Sim. Você troca de plano quando quiser pelo bot, com o comando /plano." },
]

export default function PlansPage() {
  const regular = settings.plans.filter((p) => !p.enterprise)
  const enterprise = settings.plans.find((p) => p.enterprise)

  return (
    <main>
      <PageHero
        title="Comece de graça. Pague só quando quiser mais."
        lead="O plano Básico não tem mensalidade nem limite de vendas. Cada plano acima soma recursos ao anterior, e nenhum deles cobra porcentagem sobre as suas vendas."
      >
        <ul className="hero-points">
          <li><Icon name="badge-percent" />0% de comissão do ShopEasy</li>
          <li><Icon name="circle-check" />Cancele quando quiser</li>
          <li><Icon name="lock" />Pagamento por PIX ou cartão</li>
        </ul>
      </PageHero>

      <section className="plans" aria-label="Planos">
        <div className="wrap">
          <div className="ladder">
            {regular.map((plan, i) => {
              const info = LADDER[plan.name]
              const free = plan.price === "Grátis"
              const [cur, value] = free ? ["", "Grátis"] : plan.price.split(" ")
              return (
                <div key={plan.name} className={`step step-${i + 1}`}>
                  <span className="pname">{plan.name}</span>
                  <span className="pprice cond num">
                    {cur && <span className="cur">{cur}</span>}
                    {value}
                    {plan.period && <small>{plan.period}</small>}
                  </span>
                  <p className="pfor">{info?.for ?? plan.description}</p>
                  {info?.plus && <p className="plus">{info.plus}</p>}
                  <ul>{(info?.items ?? plan.features.filter((f) => f.enabled).map((f) => f.label)).map((t) => <li key={t}>{t}</li>)}</ul>
                  {free ? (
                    <a className="btn btn-mint" href="/invite">Iniciar sua loja agora</a>
                  ) : (
                    <Link className="btn btn-ink" href={`/adquirir?plan=${plan.name.toLowerCase()}`}>Assinar o {plan.name}</Link>
                  )}
                </div>
              )
            })}
          </div>
          <div className="ladder-base" aria-hidden="true" />

          {enterprise && (
            <div className="enterprise">
              <div>
                <h2 className="section-title">{enterprise.name}</h2>
                <p className="muted">{enterprise.description}</p>
                <ul className="check-list">
                  {enterprise.features.map((f) => <li key={f.label}><Icon name="check" />{f.label}</li>)}
                </ul>
              </div>
              <div className="enterprise-cta">
                <span className="muted">Investimento</span>
                <b>{enterprise.price}</b>
                <Link className="btn btn-ink" href="/support">Fale com a gente</Link>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="page">
        <div className="wrap">
          <h2 className="section-title">Sua loja no ar em três passos</h2>
          <ol className="steps-row">
            {STEPS.map((s, i) => (
              <li key={s.title}><span className="cond num">{i + 1}</span><b>{s.title}</b><p className="muted">{s.text}</p></li>
            ))}
          </ol>
          <a className="video-card" href="https://youtu.be/-bWY9WApNgU?si=A_PU75zHDMeZzykl" target="_blank" rel="noopener noreferrer">
            <span className="video-ic"><Icon name="play" /></span>
            <span><b>Assista ao tutorial completo</b><span className="muted">Configure sua loja do zero em menos de 10 minutos, no YouTube.</span></span>
          </a>
        </div>
      </section>

      <section className="faq" aria-labelledby="faq-title">
        <div className="wrap">
          <div className="faq-head">
            <h2 id="faq-title" className="h2">Perguntas sobre os planos</h2>
            <p className="lead">Outra dúvida? <Link className="link" href="/support">Fale com o suporte</Link>.</p>
          </div>
          <div className="faq-list">
            {FAQS.map((f) => (
              <details key={f.q}>
                <summary>{f.q}<Icon name="chevron-down" /></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
