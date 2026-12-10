/** Home — ecossistema. */
export function EcosystemSection() {
  return (
    <section className="eco" aria-labelledby="eco-title">
      <div className="wrap">
        <div className="eco-head">
          <h2 id="eco-title" className="h2">Um bot no lugar de cinco.</h2>
          <p className="lead">Vendas, atendimento e automações no mesmo bot.</p>
        </div>
        <div className="eco-list">
          <div className="eco-group">
            <h3>Vender</h3>
            <ul>
              <li><span className="itile"><svg className="ic" aria-hidden="true"><use href="#i-package-check"/></svg></span><b>Produtos com estoque automático</b><span className="cmd">/produto</span></li>
              <li><span className="itile"><svg className="ic" aria-hidden="true"><use href="#i-tags"/></svg></span><b>Catálogos e cupons</b><span className="cmd">/catalogo</span></li>
              <li><span className="itile"><svg className="ic" aria-hidden="true"><use href="#i-clock"/></svg></span><b>Descontos por cargo e horário da loja</b><span className="cmd">/configuracoes</span></li>
            </ul>
          </div>
          <div className="eco-group">
            <h3>Atender</h3>
            <ul>
              <li><span className="itile"><svg className="ic" aria-hidden="true"><use href="#i-ticket"/></svg></span><b>Tickets</b><span className="cmd">/ticket</span></li>
              <li><span className="itile"><svg className="ic" aria-hidden="true"><use href="#i-chart-column"/></svg></span><b>Clientes e relatórios</b><span className="cmd">/vendas</span></li>
              <li><span className="itile"><svg className="ic" aria-hidden="true"><use href="#i-megaphone"/></svg></span><b>Mensagens e anúncios</b><span className="cmd">/anunciar</span></li>
            </ul>
          </div>
          <div className="eco-group">
            <h3>Automatizar</h3>
            <ul>
              <li><span className="itile"><svg className="ic" aria-hidden="true"><use href="#i-repeat"/></svg></span><b>Automações do servidor</b><span className="cmd">/automacoes</span></li>
              <li><span className="itile"><svg className="ic" aria-hidden="true"><use href="#i-bot"/></svg></span><b>Bot com a sua marca</b><span className="cmd">/bot</span></li>
              <li><span className="itile"><svg className="ic" aria-hidden="true"><use href="#i-user-check"/></svg></span><b>Verificação de membros</b><span className="cmd">/verificacao</span></li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
