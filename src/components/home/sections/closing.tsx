/** Home — cta final. */
export function ClosingSection() {
  return (
    <section className="close" aria-labelledby="close-title">
      <div className="wrap">
        <h2 id="close-title" className="display">Sua loja pode estar vendendo hoje à noite.</h2>
        <div className="close-side">
          <p>Adicione o bot, cadastre um produto e escolha como receber. O guia de primeiros passos leva uns dez minutos.</p>
          <div className="hero-actions">
            <a className="btn btn-ink btn-lg" href="/invite"><svg className="ic" aria-hidden="true"><use href="#i-rocket"/></svg>Iniciar sua loja agora</a>
            <a className="link" href="/plans">Conhecer os planos</a>
          </div>
        </div>
      </div>
    </section>
  )
}
