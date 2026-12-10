/** Home — planos. */
export function PlansSection() {
  return (
    <section className="plans" id="planos" aria-labelledby="plans-title">
      <div className="wrap">
        <div className="plans-head">
          <h2 id="plans-title" className="h2">Comece de graça. Pague só quando quiser mais.</h2>
          <p className="lead">O plano Básico não tem mensalidade nem limite de vendas. Cada plano acima soma recursos ao anterior.</p>
        </div>

        <div className="ladder">
          <div className="step step-1">
            <span className="pname">Básico</span>
            <span className="pprice cond num">Grátis</span>
            <p className="pfor">Para abrir a loja hoje e fazer as primeiras vendas.</p>
            <ul>
              <li>Produtos, estoque e carrinhos</li>
              <li>PIX manual e Carteira ShopEasy</li>
              <li>Personalização e equipe</li>
              <li>Relatório de vendas</li>
              <li>Dashboard web</li>
            </ul>
            <a className="btn btn-mint" href="/invite">Iniciar sua loja agora</a>
          </div>
          <div className="step step-2">
            <span className="pname">Essencial</span>
            <span className="pprice cond num"><span className="cur">R$</span>4,90<small>/mês</small></span>
            <p className="pfor">Para quem quer vender fora do próprio servidor.</p>
            <p className="plus">Tudo do Básico, mais:</p>
            <ul>
              <li>Marketplace shopeasy.sale</li>
              <li>Cupons e catálogos</li>
              <li>PIX automático (MisticPay, PushinPay, Bravex)</li>
              <li>Engaja Já</li>
            </ul>
            <a className="btn btn-ink" href="/plans">Conhecer os planos</a>
          </div>
          <div className="step step-3">
            <span className="pname">Profissional</span>
            <span className="pprice cond num"><span className="cur">R$</span>8,90<small>/mês</small></span>
            <p className="pfor">Para lojas com equipe e volume diário.</p>
            <p className="plus">Tudo do Essencial, mais:</p>
            <ul>
              <li>Mercado Pago e Efí Pay</li>
              <li>Tickets de atendimento</li>
              <li>Saldo como forma de pagamento</li>
              <li>Alertas de venda no navegador e no WhatsApp</li>

            </ul>
            <a className="btn btn-ink" href="/plans">Conhecer os planos</a>
          </div>
          <div className="step step-4">
            <span className="pname">Completo</span>
            <span className="pprice cond num"><span className="cur">R$</span>14,90<small>/mês</small></span>
            <p className="pfor">Para ter um bot só seu, com IA atendendo os clientes.</p>
            <p className="plus">Tudo do Profissional, mais:</p>
            <ul>
              <li>Bot exclusivo com nome e avatar seus</li>
              <li>Atendimento com IA e 200 mil tokens por semana</li>
              <li>Cartão (Stripe) e cripto</li>
              <li>PagSeguro e Asaas</li>
              <li>Automações e add-ons</li>
            </ul>
            <a className="btn btn-ink" href="/plans">Conhecer os planos</a>
          </div>
        </div>
        <div className="ladder-base" aria-hidden="true"></div>
        <p className="plans-foot">
          <span>Pague por PIX ou cartão, mês a mês.</span>
          <span><b>Enterprise</b>: infraestrutura e integrações sob medida. <a className="link" href="/support">Fale com a gente</a></span>
        </p>
      </div>
    </section>
  )
}
