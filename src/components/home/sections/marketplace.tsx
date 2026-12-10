/* eslint-disable @next/next/no-img-element */
/** Home — marketplace. */
export function MarketplaceSection() {
  return (
    <section className="market" id="marketplace" aria-labelledby="market-title">
      <div className="wrap">
        <p className="market-word" aria-hidden="true">shopeasy<span>.sale</span></p>
        <div className="market-copy">
          <h2 id="market-title" className="h2">Clientes que ainda não estão no seu servidor.</h2>
          <p className="lead">O marketplace público do ShopEasy mostra seus produtos para quem busca no site. A compra continua no seu servidor, pelo mesmo carrinho.</p>
          <ol className="market-steps">
            <li>Você publica o produto pela dashboard ou pelo bot.</li>
            <li>A análise automática aprova em poucos minutos.</li>
            <li>O comprador encontra o anúncio e clica em “Entrar no servidor para comprar”.</li>
            <li>Ele entra no seu servidor e compra como qualquer cliente.</li>
          </ol>
          <div className="hero-actions">
            <a className="btn btn-ink" href="https://shopeasy.sale">Explorar o marketplace</a>
            <span className="tag mint">A partir do Essencial</span>
          </div>
        </div>
        <div className="market-shot">
          <figure>
            <div className="browser" aria-hidden="true"><i></i><i></i><i></i><span>shopeasy.sale</span></div>
            <picture>
              <source media="(max-width: 680px)" srcSet="/images/marketplace/og-produto.png" width={1200} height={630}/>
              <img src="/images/marketplace/site-produto.png" alt="Página de um produto no marketplace shopeasy.sale com preço, desconto e botão para entrar no servidor" width="1440" height="590"/>
            </picture>
          </figure>
          <figcaption>Cada anúncio tem página própria, prévia para compartilhar e o selo de vendas da loja.</figcaption>
        </div>
      </div>
    </section>
  )
}
