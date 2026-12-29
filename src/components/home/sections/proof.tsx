import { RevealGroup, RevealItem, RollNumber } from "../motion"

const STATS = [
  { title: "Em vendas", value: "6", prefix: "R$", suffix: "mi", label: "vendidos pelas lojas que usam o ShopEasy" },
  { title: "Servidores", value: "19", suffix: "mil", label: "comunidades do Discord já usaram o bot" },
  { title: "Produtos", value: "70", suffix: "mil", label: "criados pelos vendedores na plataforma" },
]

/** Home — números, logo abaixo do hero. */
export function ProofSection() {
  return (
    <section className="lp-proof" aria-label="ShopEasy em números">
      <div className="wrap">
        <p className="lp-proof-lead">Lojas de jogos, contas, cursos, artes e serviços já vendem dentro das próprias comunidades com o ShopEasy.</p>
        <RevealGroup as="ul" className="lp-stats">
          {STATS.map((s) => (
            <RevealItem as="li" key={s.label}>
              <span className="lp-stat-title">{s.title}</span>
              <span className="lp-stat num"><RollNumber value={s.value} prefix={s.prefix} suffix={s.suffix} /><span className="lp-stat-plus">+</span></span>
              <span className="lp-stat-label">{s.label}</span>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
