/* eslint-disable @next/next/no-img-element */
import { ArrowUpRight } from "lucide-react"
import { Reveal } from "../motion"

/** Home — marketplace: um cartão largo com o texto à esquerda e a página real do shopeasy.sale à direita. */
export function MarketplaceSection() {
  return (
    <section className="lp-market" id="marketplace" aria-labelledby="market-title">
      <div className="wrap">
        <Reveal className="lp-market-card" y={28}>
          <div className="lp-market-copy">
            <h2 id="market-title" className="lp-h2">Clientes que ainda não estão no seu servidor.</h2>
            <p className="lp-sub">O <b>shopeasy.sale</b> mostra seus produtos para quem busca no site. A compra continua no seu servidor, pelo carrinho de sempre.</p>
            <ol className="lp-market-steps">
              <li><span className="num">1</span>Publique pela dashboard ou pelo bot.</li>
              <li><span className="num">2</span>A análise automática aprova em minutos.</li>
              <li><span className="num">3</span>O comprador entra no servidor e compra.</li>
            </ol>
            <div className="lp-actions">
              <a className="btn btn-ink" href="https://shopeasy.sale">Explorar o marketplace<ArrowUpRight className="ic arr" aria-hidden="true" /></a>
              <span className="lp-note">A partir do plano Essencial</span>
            </div>
          </div>
          <figure className="lp-market-shot">
            <div className="browser" aria-hidden="true"><i></i><i></i><i></i><span>shopeasy.sale</span></div>
            <picture>
              <source media="(max-width: 680px)" srcSet="/images/marketplace/og-produto.png" width={1200} height={630} />
              <img src="/images/marketplace/site-produto.png" alt="Página de um produto no marketplace shopeasy.sale com preço, desconto e botão para entrar no servidor" width="1440" height="590" loading="lazy" />
            </picture>
          </figure>
        </Reveal>
      </div>
    </section>
  )
}
