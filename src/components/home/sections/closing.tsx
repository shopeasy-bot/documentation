import { ArrowRight } from "lucide-react"
import { Reveal } from "../motion"

/** Home — CTA final: cartão escuro com brilho verde, centralizado. */
export function ClosingSection() {
  return (
    <section className="lp-close" aria-labelledby="close-title">
      <div className="wrap">
        <Reveal className="lp-close-card" y={28}>
          <span className="lp-close-mark" aria-hidden="true"><svg><use href="#logo" /></svg></span>
          <h2 id="close-title" className="lp-h2">Sua loja pode estar<br /> vendendo hoje à noite.</h2>
          <p className="lp-sub">Adicione o bot, cadastre um produto e escolha como receber. Leva uns dez minutos.</p>
          <div className="lp-actions">
            <a className="btn btn-ink btn-lg" href="/invite">Criar minha loja grátis<ArrowRight className="ic arr" aria-hidden="true" /></a>
            <a className="btn btn-ghost btn-lg" href="/plans">Conhecer os planos</a>
          </div>
          <p className="lp-note">Grátis para começar. Sem cartão de crédito.</p>
        </Reveal>
      </div>
    </section>
  )
}
