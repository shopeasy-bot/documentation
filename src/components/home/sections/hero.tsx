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

        <div className="hero-stage" aria-label="Exemplo de venda no Discord">
          <div className="dc hero-product">
            <div className="dc-msg">
              <div className="dc-avatar"><svg style={{ color: "var(--mint)" }}><use href="#logo"/></svg></div>
              <div>
                <div className="dc-head"><span className="dc-name">Pixel Store</span><span className="dc-app">✓ APP</span><span className="dc-time">Hoje às 14:01</span></div>
                <div className="dc-container">
                  <div className="prod-top">
                    <div>
                      <h4>Pacote de texturas Pro</h4>
                      <p className="dc-quote" style={{ marginTop: "8px" }}>512 texturas em 4K para Minecraft, com atualizações grátis.</p>
                    </div>
                    <div className="thumb" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><path d="M12 2 3 7v10l9 5 9-5V7z"/><path d="m3 7 9 5 9-5M12 12v10"/></svg></div>
                  </div>
                  <div className="price num">R$ 34,90</div>
                  <div className="stock">14 unidades disponíveis</div>
                  <div className="dc-row"><span className="dc-btn green press"><svg className="ic" style={{ width: "16px", height: "16px" }} aria-hidden="true"><use href="#i-shopping-cart"/></svg>Comprar</span><span className="dc-btn">Detalhes</span></div>
                </div>
              </div>
            </div>
          </div>

          <article className="receipt" aria-label="Linha do tempo de uma venda">
            <div className="receipt-head"><strong>Venda #48.213</strong><span>Pixel Store</span></div>
            <ol>
              <li><time>14:02:07</time><span>Cliente clicou em <b>Comprar</b></span></li>
              <li><time>14:02:08</time><span>Carrinho privado aberto em <b>#carrinho-lucas</b></span></li>
              <li><time>14:02:15</time><span>PIX gerado no Mercado Pago</span></li>
              <li className="ok"><time>14:02:41</time><span><b>Pagamento aprovado</b></span></li>
              <li className="ok"><time>14:02:42</time><span><b>Produto entregue</b> na DM do cliente</span></li>
              <li><time>14:02:42</time><span>Cargo de cliente entregue</span></li>
              <li><time>14:02:43</time><span>Alerta de venda no seu celular</span></li>
            </ol>
            <div className="receipt-total">
              <span><small>Do clique à entrega</small><span className="cond num" style={{ fontSize: "30px" }}>35 s</span></span>
              <span style={{ textAlign: "right" }}><small>Total</small><span className="cond num">R$ 34,90</span></span>
            </div>
            <p className="receipt-foot">Sem ninguém da equipe online.</p>
          </article>
        </div>
      </div>
    </section>
  )
}
