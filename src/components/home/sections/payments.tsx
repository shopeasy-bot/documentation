/* eslint-disable @next/next/no-img-element */
/** Home — pagamentos. */
export function PaymentsSection() {
  return (
    <section className="pay" id="pagamentos" aria-labelledby="pay-title">
      <div className="wrap">
        <div className="pay-head">
          <h2 id="pay-title" className="h2">Receba pelo gateway que você já usa.</h2>
          <p className="lead">Conecte sua conta e o pagamento cai direto nela. O ShopEasy confirma a compra e entrega o produto.</p>
        </div>
        <div className="fee">
          <span className="cond num">0%</span><span><b>de comissão do ShopEasy sobre as suas vendas.</b>
          Nenhuma porcentagem fica com a gente. O gateway que você escolher cobra a taxa dele, como em qualquer loja.</span>
        </div>

        <div className="filters" role="group" aria-label="Filtrar por forma de pagamento">
          <button aria-pressed="true" data-f="all">Todos</button>
          <button aria-pressed="false" data-f="pix">PIX</button>
          <button aria-pressed="false" data-f="card">Cartão</button>
          <button aria-pressed="false" data-f="crypto">Cripto</button>
          <button aria-pressed="false" data-f="saldo">Saldo</button>
        </div>
        <ul className="gw">
          <li data-m="pix"><span className="lg "><img src="/brand/logos/mercadopago.svg" alt=""/></span><strong>Mercado Pago</strong><span>PIX automático</span><em>A partir do Profissional</em></li>
          <li data-m="pix"><span className="lg wide"><img src="/brand/logos/efi.svg" alt=""/></span><strong>Efí Bank</strong><span>PIX automático</span><em>A partir do Profissional</em></li>
          <li data-m="pix"><span className="lg dark"><img src="/brand/logos/pagseguro.svg" alt=""/></span><strong>PagSeguro</strong><span>PIX automático</span><em>Bot exclusivo</em></li>
          <li data-m="pix"><span className="lg full"><img src="/brand/logos/asaas.png" alt=""/></span><strong>Asaas</strong><span>PIX automático</span><em>Bot exclusivo</em></li>
          <li data-m="pix"><span className="lg full"><img src="/brand/logos/misticpay.png" alt=""/></span><strong>MisticPay</strong><span>PIX automático</span><em>Qualquer plano pago</em></li>
          <li data-m="pix"><span className="lg full"><img src="/brand/logos/pushinpay.png" alt=""/></span><strong>PushinPay</strong><span>PIX automático</span><em>Qualquer plano pago</em></li>
          <li data-m="pix"><span className="lg icon"><svg className="ic" aria-hidden="true"><use href="#i-qr-code"/></svg></span><strong>Bravex Pay</strong><span>PIX automático</span><em>Qualquer plano pago</em></li>
          <li data-m="pix"><span className="lg full"><img src="/brand/logos/purincash.png" alt=""/></span><strong>PurinCash</strong><span>PIX automático <span className="tag soon">em breve</span></span></li>
          <li data-m="pix"><span className="lg brandmark"><svg viewBox="400 215 1145 1500" aria-hidden="true"><use href="#logo"/></svg></span><strong>Carteira ShopEasy</strong><span>PIX automático</span><em>Grátis</em></li>
          <li data-m="card"><span className="lg "><img src="/brand/logos/stripe.svg" alt=""/></span><strong>Stripe</strong><span>Cartão de crédito</span><em>Bot exclusivo</em></li>
          <li data-m="crypto"><span className="lg dark wm"><img src="/brand/logos/nowpayments.svg" alt=""/></span><strong>NOWPayments</strong><span>Bitcoin e outras criptos</span><em>Bot exclusivo</em></li>
          <li data-m="crypto"><span className="lg "><img src="/brand/logos/cryptomus-mark.svg" alt=""/></span><strong>Cryptomus</strong><span>Bitcoin e outras criptos</span><em>Bot exclusivo</em></li>
          <li data-m="pix"><span className="lg "><img src="/brand/logos/pix.svg" alt=""/></span><strong>PIX manual</strong><span>Sua chave, aprovação pelo comprovante</span><em>Grátis</em></li>
          <li data-m="saldo"><span className="lg icon"><svg className="ic" aria-hidden="true"><use href="#i-wallet"/></svg></span><strong>Saldo da loja</strong><span>Créditos do cliente na sua loja</span><em>A partir do Profissional</em></li>
        </ul>

        <div className="wallet">
          <div className="wallet-copy">
            <h3 className="h3" style={{ fontSize: "30px", fontVariationSettings: "'wdth' 104" }}>Ainda não tem gateway? Use a Carteira ShopEasy.</h3>
            <p className="lead">Ela é criada no primeiro pagamento e funciona no plano grátis. Você consulta o saldo e pede o saque por PIX no próprio bot, com <b>/carteira</b>.</p>
          </div>
          <div className="wallet-shot dc" style={{ padding: "6px 0" }}>
            <div className="dc-msg">
              <div className="dc-avatar"><svg style={{ color: "var(--mint)" }}><use href="#logo"/></svg></div>
              <div>
                <div className="dc-head"><span className="dc-name">ShopEasy</span><span className="dc-app">✓ APP</span><span className="dc-time">Hoje às 09:12</span></div>
                <div className="dc-container">
                  <h4>Sua carteira</h4>
                  <p className="dc-small">Configure e gerencie sua carteira de pagamentos</p>
                  <div className="sep"></div>
                  <div className="wallet-num num">R$ 1.284,50</div>
                  <div className="dc-small">Saldo disponível</div>
                  <div className="dc-row"><span className="dc-btn green">Sacar por PIX</span><span className="dc-btn">Histórico de saques</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
