/** Home — segurança. */
export function SecuritySection() {
  return (
    <section className="safe on-dark" aria-labelledby="safe-title">
      <div className="wrap">
        <h2 id="safe-title" className="h2">Feito para lidar com dinheiro de verdade.</h2>
        <p className="safe-intro">Regras que o cliente não consegue contornar.</p>
        <div className="safe-grid">
          <div><svg className="ic" aria-hidden="true"><use href="#i-shield-ban"/></svg><b>Anti-fraude na compra</b></div>
          <div><svg className="ic" aria-hidden="true"><use href="#i-calculator"/></svg><b>Preço calculado no servidor</b></div>
          <div><svg className="ic" aria-hidden="true"><use href="#i-copy-check"/></svg><b>Uma aprovação por pagamento</b></div>
          <div><svg className="ic" aria-hidden="true"><use href="#i-flag"/></svg><b>Denúncia de compra</b></div>
          <div><svg className="ic" aria-hidden="true"><use href="#i-scan-search"/></svg><b>Marketplace revisado</b></div>
          <div><svg className="ic" aria-hidden="true"><use href="#i-cloud"/></svg><b>Imagens na nossa nuvem</b></div>
        </div>
      </div>
    </section>
  )
}
