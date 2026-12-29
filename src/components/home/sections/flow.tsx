import { SectionHead } from "../section-head"

/** Home — como funciona: quatro etapas que avançam sozinhas, ao lado da réplica do Discord. */
export function FlowSection() {
  return (
    <section className="lp-flow" id="como-funciona" aria-labelledby="flow-title">
      <div className="wrap">
        <SectionHead id="flow-title" title={<>Do clique em Comprar<br /> até a DM do cliente.</>}
          text="Sem site externo: a venda inteira acontece no seu servidor, mesmo com você offline." />

        <div className="lp-flow-body">
        <ol className="lp-steps" role="tablist" aria-label="Etapas da venda">
          <li><button role="tab" id="t1" aria-controls="p1" aria-selected="true"><span className="n num">01</span><span className="t">O cliente escolhe o produto</span><span className="d">Publique com <b>/produto criar</b> e o painel mostra preço, estoque e o botão Comprar.</span><i className="prog" aria-hidden="true" /></button></li>
          <li><button role="tab" id="t2" aria-controls="p2" aria-selected="false" tabIndex={-1}><span className="n num">02</span><span className="t">Um carrinho privado abre</span><span className="d">O bot abre um canal só para o cliente ajustar quantidade e aplicar cupom.</span><i className="prog" aria-hidden="true" /></button></li>
          <li><button role="tab" id="t3" aria-controls="p3" aria-selected="false" tabIndex={-1}><span className="n num">03</span><span className="t">Ele paga como preferir</span><span className="d">PIX, cartão, cripto ou saldo da loja, com o valor calculado pelo ShopEasy.</span><i className="prog" aria-hidden="true" /></button></li>
          <li><button role="tab" id="t4" aria-controls="p4" aria-selected="false" tabIndex={-1}><span className="n num">04</span><span className="t">O produto chega na hora</span><span className="d">Com o pagamento confirmado, o item do estoque vai para a DM na hora.</span><i className="prog" aria-hidden="true" /></button></li>
        </ol>

        <div className="lp-flow-screen">
          <div className="window">
            <div className="window-bar" id="win-title"><span className="hash">#</span><span id="win-channel">loja</span><span className="topic" id="win-topic">Produtos da Pixel Store</span></div>
            <div className="window-body dc">

              <div className="panel" id="p1" role="tabpanel" aria-labelledby="t1">
                <div className="dc-msg">
                  <div className="dc-avatar"><svg style={{ color: "var(--mint)" }}><use href="#logo"/></svg></div>
                  <div>
                    <div className="dc-head"><span className="dc-name">Pixel Store</span><span className="dc-app">✓ APP</span><span className="dc-time">Hoje às 14:01</span></div>
                    <div className="dc-container">
                      <div className="prod-top">
                        <div><h4>Pacote de texturas Pro</h4><p className="dc-quote" style={{ marginTop: "8px" }}>512 texturas em 4K para Minecraft, com atualizações grátis.</p></div>
                        <div className="thumb" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><path d="M12 2 3 7v10l9 5 9-5V7z"/><path d="m3 7 9 5 9-5M12 12v10"/></svg></div>
                      </div>
                      <div className="price num">R$ 34,90</div>
                      <div className="stock">14 unidades disponíveis</div>
                      <div className="dc-row"><span className="dc-btn green"><svg className="ic" style={{ width: "16px", height: "16px" }} aria-hidden="true"><use href="#i-shopping-cart"/></svg>Comprar</span><span className="dc-btn">Detalhes</span></div>
                    </div>
                  </div>
                </div>
                <div className="dc-msg">
                  <div className="dc-avatar"><svg style={{ color: "var(--mint)" }}><use href="#logo"/></svg></div>
                  <div>
                    <div className="dc-head"><span className="dc-name">Pixel Store</span><span className="dc-app">✓ APP</span><span className="dc-time">Hoje às 14:01</span></div>
                    <div className="dc-container" style={{ borderLeftColor: "#f0b232" }}>
                      <h4>Skin pack Halloween</h4>
                      <div className="price num" style={{ fontSize: "18px" }}>R$ 12,00 <span className="dc-small" style={{ textDecoration: "line-through", fontWeight: "400" }}>R$ 15,00</span></div>
                      <div className="dc-row"><span className="dc-btn green"><svg className="ic" style={{ width: "16px", height: "16px" }} aria-hidden="true"><use href="#i-shopping-cart"/></svg>Comprar</span></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="panel" id="p2" role="tabpanel" aria-labelledby="t2" hidden>
                <div className="dc-msg">
                  <div className="dc-avatar"><svg style={{ color: "var(--mint)" }}><use href="#logo"/></svg></div>
                  <div>
                    <div className="dc-head"><span className="dc-name">Pixel Store</span><span className="dc-app">✓ APP</span><span className="dc-time">Hoje às 14:02</span></div>
                    <p className="dc-body"><span className="dc-mention">@lucas</span> seu carrinho está pronto.</p>
                    <div className="dc-container">
                      <h4>Carrinho</h4>
                      <div className="sep"></div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px" }}>
                        <div><b style={{ color: "#f2f3f5" }}>Pacote de texturas Pro</b><div className="dc-small num">R$ 34,90 cada</div></div>
                        <div className="qty" aria-label="Quantidade 1"><span>−</span><span>1</span><span>+</span></div>
                      </div>
                      <div className="sep"></div>
                      <dl className="kv"><dt>Subtotal</dt><dd className="num">R$ 34,90</dd><dt>Cupom</dt><dd>nenhum</dd><dt>Total</dt><dd className="num"><b>R$ 34,90</b></dd></dl>
                      <div className="dc-row"><span className="dc-btn green">Ir para o pagamento</span><span className="dc-btn">Aplicar cupom</span><span className="dc-btn">Cancelar</span></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="panel" id="p3" role="tabpanel" aria-labelledby="t3" hidden>
                <div className="dc-msg">
                  <div className="dc-avatar"><svg style={{ color: "var(--mint)" }}><use href="#logo"/></svg></div>
                  <div>
                    <div className="dc-head"><span className="dc-name">Pixel Store</span><span className="dc-app">✓ APP</span><span className="dc-time">Hoje às 14:02</span></div>
                    <div className="dc-container">
                      <h4>Como você quer pagar?</h4>
                      <div className="methods" role="presentation">
                        <div className="on"><i></i>PIX <span className="dc-small" style={{ marginLeft: "auto" }}>aprovação na hora</span></div>
                        <div><i></i>Cartão de crédito</div>
                        <div><i></i>Cripto</div>
                        <div><i></i>Saldo da loja <span className="dc-small num" style={{ marginLeft: "auto" }}>R$ 8,00 disponível</span></div>
                      </div>
                      <div className="pix">
                        <svg id="qr" viewBox="0 0 29 29" shapeRendering="crispEdges" aria-label="QR Code do PIX (ilustrativo)"></svg>
                        <div>
                          <b style={{ color: "#f2f3f5" }} className="num">R$ 34,90</b>
                          <div className="dc-small">Expira em 10 minutos</div>
                          <div className="dc-code">00020126580014br.gov.bcb.pix…</div>
                          <div className="dc-row"><span className="dc-btn blurple">Copiar código</span><span className="dc-btn">Verificar pagamento</span></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="panel" id="p4" role="tabpanel" aria-labelledby="t4" hidden>
                <div className="dc-msg">
                  <div className="dc-avatar"><svg style={{ color: "var(--mint)" }}><use href="#logo"/></svg></div>
                  <div>
                    <div className="dc-head"><span className="dc-name">Pixel Store</span><span className="dc-app">✓ APP</span><span className="dc-time">Hoje às 14:02</span></div>
                    <div className="dc-container">
                      <h4>✅ Pagamento aprovado</h4>
                      <p className="dc-small" style={{ marginTop: "4px" }}>Obrigado pela compra na Pixel Store.</p>
                      <div className="sep"></div>
                      <b style={{ color: "#f2f3f5" }}>Pacote de texturas Pro</b>
                      <div className="dc-code">Download: pixelstore.gg/d/7K2M-Q9WD<br/>Licença: PXP-7K2M-Q9WD-4TZA</div>
                      <div className="sep"></div>
                      <p className="dc-small">Pedido #48.213 · pago com PIX · entregue às 14:02</p>
                      <div className="dc-row"><span className="dc-btn">⭐ Avaliar compra</span><span className="dc-btn">Abrir ticket</span></div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
        </div>
      </div>
    </section>
  )
}
