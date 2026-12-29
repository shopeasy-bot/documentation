import { ArrowRight, Check } from "lucide-react"
import { RevealGroup, RevealItem } from "../motion"
import { SectionHead } from "../section-head"

type Plan = { name: string; price: string | null; for: string; plus?: string; items: string[]; href: string; cta: string; featured?: boolean }

const PLANS: Plan[] = [
  {
    name: "Básico", price: null, for: "Para abrir a loja hoje e fazer as primeiras vendas.",
    items: ["Produtos, estoque e carrinhos", "PIX manual", "Personalização e equipe", "Relatório de vendas", "Dashboard web com a Lia"],
    href: "/invite", cta: "Começar grátis",
  },
  {
    name: "Essencial", price: "4,90", for: "Para quem quer vender fora do próprio servidor.", plus: "Tudo do Básico, mais:",
    items: ["Marketplace shopeasy.sale", "Cupons e catálogos", "PIX automático (MisticPay, PushinPay, Bravex)", "Engaja Já"],
    href: "/adquirir?plan=essencial", cta: "Assinar o Essencial",
  },
  {
    name: "Profissional", price: "8,90", for: "Para lojas com equipe e volume diário.", plus: "Tudo do Essencial, mais:",
    items: ["Mercado Pago e Efí Pay", "ShopEasy Wallet com saque por PIX", "Tickets de atendimento", "Saldo como forma de pagamento", "Alertas de venda no navegador e no WhatsApp"],
    href: "/adquirir?plan=profissional", cta: "Assinar o Profissional",
  },
  {
    name: "Completo", price: "14,90", for: "Para ter um bot só seu, com IA atendendo os clientes.", plus: "Tudo do Profissional, mais:",
    items: ["Bot exclusivo com nome e avatar seus", "Atendimento com IA e 300 mil tokens por semana", "Cartão (Stripe) e cripto", "PagSeguro e Asaas", "Automações e add-ons"],
    href: "/adquirir?plan=completo", cta: "Assinar o Completo", featured: true,
  },
]

/** Home — planos: quatro cartões, o grátis como ponto de partida e o Completo em destaque. */
export function PlansSection() {
  return (
    <section className="lp-plans" id="planos" aria-labelledby="plans-title">
      <div className="wrap">
        <SectionHead id="plans-title" layout="center" title={<>Comece de graça.<br /> Pague só quando quiser mais.</>}
          text="O Básico não tem mensalidade nem limite de vendas. Cada plano soma recursos ao anterior." />

        <RevealGroup className="lp-plan-grid">
          {PLANS.map((p) => (
            <RevealItem as="article" key={p.name} className={`lp-plan${p.featured ? " featured" : ""}`}>
              <header>
                <h3>{p.name}{p.featured ? <span className="lp-tag mint">Mais completo</span> : null}</h3>
                <p className="lp-price num">
                  {p.price ? <><small>R$</small>{p.price}<em>/mês</em></> : <>Grátis<em>para sempre</em></>}
                </p>
                <p className="lp-plan-for">{p.for}</p>
              </header>
              <a className={`btn ${p.featured || !p.price ? "btn-ink" : "btn-ghost"} full`} href={p.href}>{p.cta}<ArrowRight className="ic arr" aria-hidden="true" /></a>
              {p.plus ? <p className="lp-plan-plus">{p.plus}</p> : null}
              <ul>
                {p.items.map((it) => <li key={it}><Check className="ic" aria-hidden="true" strokeWidth={2.2} />{it}</li>)}
              </ul>
            </RevealItem>
          ))}
        </RevealGroup>

        <p className="lp-plans-foot">
          <span>Pague por PIX ou cartão, mês a mês. <a className="link" href="/plans">Comparar todos os recursos</a></span>
          <span><b>Enterprise</b>: suporte exclusivo e bot com mais memória, a partir de R$ 39,90/mês. <a className="link" href="/plans#enterprise">Ver opções</a></span>
        </p>
      </div>
    </section>
  )
}
