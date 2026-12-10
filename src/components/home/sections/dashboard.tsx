/* eslint-disable @next/next/no-img-element */
/** Home — dashboard. */
export function DashboardSection() {
  return (
    <section className="dash" aria-labelledby="dash-title">
      <div className="wrap">
        <div className="dash-copy">
          <h2 id="dash-title" className="h2">Pelo Discord ou pela dashboard.</h2>
          <p className="lead">Gerencie a loja também pelo navegador ou celular.</p>
          <div className="hero-actions"><a className="btn btn-ink" href="/login">Abrir a dashboard</a></div>
        </div>
        <div className="dash-shots">
          <img className="shot-desk" src="/images/dashboard/visao-geral.png" alt="Visão geral da dashboard do ShopEasy com receita, vendas, ticket médio e gráfico dos últimos 30 dias" width="1366" height="820"/>
          <div className="notif" role="img" aria-label="Notificação de venda no celular">
            <span className="ic"><svg viewBox="400 215 1145 1500"><use href="#logo" style={{ color: "var(--mint)" }}/></svg></span>
            <span><b>Venda aprovada: R$ 34,90</b><span>Pacote de texturas Pro, na Pixel Store</span></span>
          </div>
          <div className="shot-phone"><img src="/images/dashboard/celular.png" alt="Dashboard do ShopEasy aberta no celular" width="780" height="1688"/></div>
        </div>
      </div>
    </section>
  )
}
