import { HeroPhone } from "../hero-phone"

/** Home — hero: fundo claro, verde só nos destaques, texto enxuto à esquerda e o celular à direita. */
export function HeroSection() {
  return (
    <section className="hero hero-light" aria-labelledby="hero-title">
      <div className="wrap">
        <div className="hero-copy">
          <span className="hero-kicker"><span className="hk-dot" aria-hidden="true" />Bot de vendas para Discord</span>
          <h1 id="hero-title" className="display">A loja do seu servidor, funcionando <mark>sozinha</mark>.</h1>
          <p className="lead">Pagamento, entrega na DM e atendimento com IA, tudo automático dentro do seu servidor.</p>
          <div className="hero-actions">
            <a className="btn btn-ink btn-lg" href="/invite"><svg className="ic" aria-hidden="true"><use href="#i-rocket"/></svg>Iniciar sua loja agora</a>
            <a className="btn btn-ghost btn-lg" href="#como-funciona">Ver como funciona</a>
          </div>
          <ul className="hero-checks">
            <li><svg className="ic" aria-hidden="true"><use href="#i-circle-check"/></svg>Grátis para começar</li>
            <li><svg className="ic" aria-hidden="true"><use href="#i-circle-check"/></svg>0% de comissão</li>
            <li><svg className="ic" aria-hidden="true"><use href="#i-circle-check"/></svg>Sem cartão de crédito</li>
          </ul>
        </div>

        <div className="hero-stage">
          <HeroPhone />
        </div>
      </div>
    </section>
  )
}
