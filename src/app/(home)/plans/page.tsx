import Link from "next/link"
import { dashboardUrl } from "@/lib/site"
import type { Metadata } from "next"
import settings from "@/../settings.json"
import { Icon, type IconName } from "@/components/site/icon"
import { LADDER } from "@/lib/plan-ladder"
import { COMPARE, type CompareValue } from "@/lib/plan-compare"
import { pageMetadata } from "@/lib/seo"
import "@/styles/plans.css"

export const metadata: Metadata = pageMetadata({ title: "Planos e preços", ogTitle: "Comece de graça. Pague só quando quiser mais.", description: "Plano Básico grátis para sempre, sem limite de vendas. Planos pagos a partir de R$ 4,90/mês, e nenhum cobra porcentagem das vendas (0% de taxa).", path: "/plans" })

const SHORT: Record<string, string> = { "Básico": "Básico", Essencial: "Essenc.", Profissional: "Profis.", Completo: "Compl." }

const INCLUDED: { icon: IconName; title: string; text: string }[] = [
  { icon: "badge-percent", title: "0% de comissão", text: "O ShopEasy não fica com nada das suas vendas. Só o gateway cobra a taxa dele." },
  { icon: "zap", title: "Vendas ilimitadas", text: "Nenhum plano limita quantas vendas a sua loja faz por mês." },
  { icon: "package-check", title: "Entrega automática", text: "Pagamento confirmado, produto entregue no privado do cliente." },
  { icon: "lia", title: "Lia na dashboard", text: "A assistente explica o passo a passo e abre a tela certa." },
  { icon: "dashboard", title: "Dashboard web", text: "Configure tudo pelo navegador ou por comandos no Discord." },
  { icon: "circle-check", title: "Sem fidelidade", text: "Mês a mês, por PIX ou cartão. Cancele quando quiser." },
]

const FAQS = [
  { q: "Posso começar de graça mesmo?", a: "Sim. O plano Básico não tem mensalidade, prazo nem limite de vendas." },
  { q: "Qual plano é o certo para mim?", a: "Comece no Básico. Assine o Essencial quando quiser PIX automático e o marketplace, o Profissional quando precisar de tickets e Mercado Pago, e o Completo para ter um bot só seu com atendimento por IA." },
  { q: "O ShopEasy fica com uma parte das vendas?", a: "Não cobramos porcentagem sobre as suas vendas, em nenhum plano. O gateway que você escolher cobra a taxa dele." },
  { q: "Como pago o plano?", a: "Por PIX ou cartão de crédito, mês a mês. Você pode cancelar quando quiser, sem multa nem fidelidade." },
  { q: "Posso mudar de plano depois?", a: "Sim. Você troca de plano quando quiser pelo bot, com o comando /plano." },
  { q: "O que é o bot exclusivo do plano Completo?", a: "Um bot com o nome, o avatar e o status da sua loja, só para o seu servidor. É nele que roda o atendimento com IA." },
  { q: "E se os tokens de IA acabarem na semana?", a: "A cota de 300 mil tokens volta toda segunda-feira. Se precisar de mais antes disso, compre pacotes a partir de 1 milhão de tokens, válidos por 90 dias." },
  { q: "Preciso saber programar?", a: "Não. Tudo é configurado por comandos e menus no Discord, ou pela dashboard." },
]

function Cell({ v }: { v: CompareValue }) {
  if (v === true) return <span className="yes" role="img" aria-label="Incluso"><Icon name="check" /></span>
  if (v === false) return <span className="no" aria-label="Não incluso" role="img">—</span>
  return <span className="val">{v}</span>
}

export default function PlansPage() {
  const regular = settings.plans.filter((p) => !p.enterprise)
  const enterprise = settings.plans.find((p) => p.enterprise)

  return (
    <main className="pp">
      <section className="pp-hero">
        <div className="wrap">
          <div>
            <h1>Comece de graça.<br /> Pague só quando quiser mais.</h1>
            <p className="pp-lead">O Básico não tem mensalidade nem limite de vendas. Cada plano soma recursos ao anterior, e nenhum cobra porcentagem sobre as suas vendas.</p>
            <a className="pp-help" href="#comparar"><Icon name="search" />Não sabe qual escolher? Compare os recursos</a>
          </div>
          <ul className="pp-trust">
            <li><Icon name="badge-percent" />0% de comissão em todos os planos</li>
            <li><Icon name="circle-check" />Sem fidelidade, cancele quando quiser</li>
            <li><Icon name="lock" />Pagamento por PIX ou cartão</li>
          </ul>
        </div>
      </section>

      <section className="pp-plans" aria-label="Planos">
        <div className="wrap">
          <div className="pp-grid">
            {regular.map((plan) => {
              const info = LADDER[plan.name]
              const free = plan.price === "Grátis"
              const value = free ? "Grátis" : plan.price.replace("R$ ", "")
              return (
                <article key={plan.name} className={`pp-card${plan.popular ? " popular" : ""}`}>
                  <header>
                    <h2>{plan.name}</h2>
                    {plan.popular && <span className="pp-badge"><Icon name="star" />Mais popular</span>}
                    {plan.name === "Completo" && <span className="pp-badge soft"><Icon name="sparkles" />Bot + IA</span>}
                  </header>
                  <p className="pp-for">{info?.for ?? plan.description}</p>
                  <p className="pp-price num">
                    {!free && <small>R$</small>}
                    {value}
                    {!free && <em>/mês</em>}
                  </p>
                  <p className="pp-bill">{free ? "Para sempre, sem cartão" : "Cobrança mensal, sem fidelidade"}</p>
                  {free ? (
                    <a className="btn btn-ghost full" href="/invite">Começar grátis<Icon name="arrow-right" className="ic arr" /></a>
                  ) : (
                    <Link className={`btn ${plan.popular ? "btn-ink" : "btn-ghost"} full`} href={`/adquirir?plan=${plan.name.toLowerCase()}`}>
                      Assinar o {plan.name}<Icon name="arrow-right" className="ic arr" />
                    </Link>
                  )}
                  <div className="pp-feats">
                    {info?.plus && <p className="pp-plus">{info.plus}</p>}
                    <ul>
                      {(info?.items ?? plan.features.filter((f) => f.enabled).map((f) => f.label)).map((t) => (
                        <li key={t}><Icon name="circle-check" />{t}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              )
            })}
          </div>

          {enterprise && (
            <div className="pp-ent" id="enterprise">
              <div className="pp-ent-main">
                <h2><span className="pp-ent-ic"><Icon name="rocket" /></span>{enterprise.name}<span className="muted">{enterprise.description}</span></h2>
                <ul>
                  {enterprise.features.map((f) => <li key={f.label}><Icon name="check" />{f.label}</li>)}
                </ul>
              </div>
              <div className="pp-tiers">
                {enterprise.tiers?.map((t) => (
                  <article key={t.name}>
                    <h3>{t.name}</h3>
                    <p className="pp-tier-price num">{t.price}<em>/mês</em></p>
                    <p className="pp-tier-min">Vendas mínimas: {t.minSales} por mês</p>
                    <ul>
                      {t.features.map((f) => <li key={f}><Icon name="check" />{f}</li>)}
                    </ul>
                  </article>
                ))}
              </div>
              <div className="pp-ent-cta">
                <p>As vendas mínimas são conferidas só na contratação. Depois, você renova mesmo que um mês venda menos.</p>
                <a className="btn btn-ghost" href={dashboardUrl}>Assinar pela dashboard<Icon name="arrow-right" className="ic arr" /></a>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="pp-section" aria-labelledby="incluso-title">
        <div className="wrap">
          <div className="pp-head">
            <h2 id="incluso-title">Incluso em todos os planos</h2>
            <p>Do Básico ao Completo, a loja já começa com isso. Nada disso é cobrado à parte.</p>
          </div>
          <ul className="pp-incl">
            {INCLUDED.map((it) => (
              <li key={it.title}><Icon name={it.icon} /><b>{it.title}</b><span>{it.text}</span></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pp-section" id="comparar" aria-labelledby="comparar-title">
        <div className="wrap">
          <div className="pp-head">
            <h2 id="comparar-title">Comparação de recursos</h2>
            <p>Tudo o que cada plano libera, lado a lado.</p>
          </div>

          <div className="pp-cmp">
            <div className="pp-cmp-head" aria-hidden="true">
              <div className="pp-cmp-corner"><span>Plano</span></div>
              {regular.map((plan) => (
                <div key={plan.name} className={plan.popular ? "popular" : undefined}>
                  <b><span className="full">{plan.name}</span><span className="short">{SHORT[plan.name] ?? plan.name}</span></b>
                  <span className="pp-cmp-price">{plan.price === "Grátis" ? "Grátis" : <>{plan.price}<small>/mês</small></>}</span>
                  <Link className={`btn btn-sm ${plan.popular ? "btn-ink" : "btn-ghost"}`} href={plan.price === "Grátis" ? "/invite" : `/adquirir?plan=${plan.name.toLowerCase()}`} tabIndex={-1}>
                    {plan.price === "Grátis" ? "Começar" : "Assinar"}
                  </Link>
                </div>
              ))}
            </div>

            {COMPARE.map((group) => (
              <details key={group.title} className="pp-cmp-group" open>
                <summary><Icon name={group.icon} />{group.title}<Icon name="chevron-down" className="ic chev" /></summary>
                <table>
                  <caption className="sr-only">{group.title}</caption>
                  <colgroup><col />{regular.map((p) => <col key={p.name} className="plan" />)}</colgroup>
                  <thead className="sr-only">
                    <tr><th scope="col">Recurso</th>{regular.map((p) => <th key={p.name} scope="col">{p.name}</th>)}</tr>
                  </thead>
                  <tbody>
                    {group.rows.map((row) => (
                      <tr key={row.label}>
                        <th scope="row">
                          {row.label}
                          {row.hint && <span className="pp-hint" tabIndex={0} aria-label={row.hint}><Icon name="info" /><span role="tooltip">{row.hint}</span></span>}
                        </th>
                        {row.values.map((v, i) => <td key={i} className={regular[i]?.popular ? "popular" : undefined}><Cell v={v} /></td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="pp-section pp-faq" aria-labelledby="faq-title">
        <div className="wrap">
          <aside>
            <h2 id="faq-title">Perguntas frequentes</h2>
            <p>As dúvidas mais comuns sobre planos e pagamento.</p>
            <div className="pp-aside-card">
              <Icon name="chat" />
              <div>
                <b>Ainda com dúvida?</b>
                <span>Fale com o suporte sobre planos, recursos e formas de pagamento antes de assinar.</span>
                <Link className="link" href="/support">Falar com o suporte</Link>
              </div>
            </div>
            <a className="pp-aside-card" href="https://youtu.be/-bWY9WApNgU?si=A_PU75zHDMeZzykl" target="_blank" rel="noopener noreferrer">
              <span className="pp-play"><Icon name="play" /></span>
              <div>
                <b>Assista ao tutorial completo</b>
                <span>Configure sua loja do zero em menos de 10 minutos, no YouTube.</span>
              </div>
            </a>
          </aside>
          <div className="pp-faq-list">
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
