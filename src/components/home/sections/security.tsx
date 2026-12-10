/** Home — segurança. */
export function SecuritySection() {
  return (
    <section className="safe on-dark" aria-labelledby="safe-title">
      <div className="wrap">
        <h2 id="safe-title" className="h2">Feito para lidar com dinheiro de verdade.</h2>
        <p className="safe-intro">Cada pagamento passa por regras que o cliente não consegue contornar, e cada loja tem ferramentas para barrar contas suspeitas.</p>
        <div className="safe-grid">
          <div><svg className="ic" aria-hidden="true"><use href="#i-shield-ban"/></svg><b>Anti-fraude na compra</b><p>Bloqueie contas do Discord criadas há poucos dias e exija um cargo de verificado para comprar.</p></div>
          <div><svg className="ic" aria-hidden="true"><use href="#i-calculator"/></svg><b>Preço calculado no servidor</b><p>O valor de cada carrinho é recalculado pelo ShopEasy na hora de cobrar, com cupons e descontos aplicados por regra.</p></div>
          <div><svg className="ic" aria-hidden="true"><use href="#i-copy-check"/></svg><b>Uma aprovação por pagamento</b><p>Um mesmo pagamento nunca libera o produto duas vezes, mesmo se o gateway avisar mais de uma vez.</p></div>
          <div><svg className="ic" aria-hidden="true"><use href="#i-flag"/></svg><b>Denúncia de compra</b><p>Depois da compra, o cliente tem um botão para denunciar a loja à equipe do ShopEasy.</p></div>
          <div><svg className="ic" aria-hidden="true"><use href="#i-scan-search"/></svg><b>Marketplace revisado</b><p>Todo anúncio passa por análise automática e pela equipe antes de aparecer no site.</p></div>
          <div><svg className="ic" aria-hidden="true"><use href="#i-cloud"/></svg><b>Imagens na nossa nuvem</b><p>As imagens dos produtos ficam no armazenamento do ShopEasy, com endereço próprio. Não dependem de links do Discord.</p></div>
        </div>
      </div>
    </section>
  )
}
