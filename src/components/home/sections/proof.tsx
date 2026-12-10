/** Home — números. */
export function ProofSection() {
  return (
    <section className="proof" aria-label="ShopEasy em números">
      <div className="wrap">
        <p className="proof-intro">Lojas de jogos, contas, cursos, artes e serviços já usam o ShopEasy para vender dentro das próprias comunidades.</p>
        <div className="ledger">
          <div><svg className="ic" aria-hidden="true"><use href="#i-banknote"/></svg><span className="cond num">R$ 6 mi<sup>+</sup></span><p><b>vendidos</b> pelas lojas que usam o ShopEasy</p></div>
          <div><svg className="ic" aria-hidden="true"><use href="#i-users"/></svg><span className="cond num">19 mil<sup>+</sup></span><p><b>servidores</b> do Discord já usaram o bot</p></div>
          <div><svg className="ic" aria-hidden="true"><use href="#i-package-check"/></svg><span className="cond num">70 mil<sup>+</sup></span><p><b>produtos</b> criados pelos vendedores</p></div>
          <div className="zero"><svg className="ic" aria-hidden="true"><use href="#i-badge-percent"/></svg><span className="cond num">0%</span><p><b>de comissão do ShopEasy</b> sobre as suas vendas. O gateway cobra a taxa dele.</p></div>
        </div>
      </div>
    </section>
  )
}
