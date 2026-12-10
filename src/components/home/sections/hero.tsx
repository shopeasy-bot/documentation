import { HeroPhone } from "../hero-phone"

/** Home — hero. */
export function HeroSection() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap">
        <div className="hero-copy">
          <h1 id="hero-title" className="display">A loja do seu servidor, funcionando sozinha.</h1>
          <p className="lead">O ShopEasy recebe o pagamento, entrega o produto na DM do cliente e responde dúvidas com IA. Você acompanha tudo pelo Discord ou pela dashboard.</p>
          <div className="hero-actions">
            <a className="btn btn-ink btn-lg" href="/invite"><svg className="ic" aria-hidden="true"><use href="#i-rocket"/></svg>Iniciar sua loja agora</a>
            <a className="link" href="#como-funciona">Ver como funciona</a>
          </div>
          <ul className="hero-points"><li><svg className="ic" aria-hidden="true"><use href="#i-circle-check"/></svg>Grátis para começar, sem cartão</li><li><svg className="ic" aria-hidden="true"><use href="#i-badge-percent"/></svg>0% de comissão do ShopEasy</li><li><svg className="ic" aria-hidden="true"><use href="#i-zap"/></svg>Entrega automática na DM</li></ul>
        </div>

        <div className="hero-stage">
          <HeroPhone />
        </div>
      </div>
    </section>
  )
}
