import { HeroPhone } from "../hero-phone"

/** Home — hero: título, texto curto, CTA e o celular. */
export function HeroSection() {
  return (
    <section className="hero hero-light" aria-labelledby="hero-title">
      <div className="wrap">
        <div className="hero-copy">
          <h1 id="hero-title" className="display">A loja do seu servidor, funcionando <mark>sozinha</mark>.</h1>
          <p className="lead">Pagamento, entrega na DM e atendimento com IA, tudo automático dentro do seu servidor. Grátis para começar e sem comissão nas vendas.</p>
          <div className="hero-actions">
            <a className="btn btn-ink btn-lg" href="/invite"><svg className="ic" aria-hidden="true"><use href="#i-rocket"/></svg>Iniciar sua loja agora</a>
            <a className="btn btn-ghost btn-lg" href="#como-funciona">Ver como funciona</a>
          </div>
        </div>

        <div className="hero-stage">
          <HeroPhone />
        </div>
      </div>
    </section>
  )
}
