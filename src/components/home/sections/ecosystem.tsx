/** Home — ecossistema. */
export function EcosystemSection() {
  return (
    <section className="eco" aria-labelledby="eco-title">
      <div className="wrap">
        <div className="eco-head">
          <h2 id="eco-title" className="h2">Um bot no lugar de cinco.</h2>
          <p className="lead">Vendas, atendimento, proteção e automações usam os mesmos produtos, clientes e permissões. Nada de juntar bots que não conversam entre si.</p>
        </div>
        <div className="eco-list">
          <div className="eco-group">
            <h3>Vender</h3>
            <ul>
              <li><span className="itile"><svg className="ic" aria-hidden="true"><use href="#i-package-check"/></svg></span><b>Produtos com estoque automático</b><p>Cada venda tira um item do estoque e entrega sozinha. Também aceita estoque manual e por quantidade.</p><span className="cmd">/produto</span></li>
              <li><span className="itile"><svg className="ic" aria-hidden="true"><use href="#i-tags"/></svg></span><b>Catálogos e cupons</b><p>Agrupe produtos num só painel e crie cupons de desconto com limite e validade.</p><span className="cmd">/catalogo</span></li>
              <li><span className="itile"><svg className="ic" aria-hidden="true"><use href="#i-clock"/></svg></span><b>Descontos por cargo e horário da loja</b><p>Desconto automático para quem tem um cargo e loja que abre e fecha sozinha nos horários que você definir.</p><span className="cmd">/configuracoes</span></li>
            </ul>
          </div>
          <div className="eco-group">
            <h3>Atender</h3>
            <ul>
              <li><span className="itile"><svg className="ic" aria-hidden="true"><use href="#i-ticket"/></svg></span><b>Tickets</b><p>Painel de atendimento em que a equipe assume cada conversa. A IA pode responder até alguém assumir.</p><span className="cmd">/ticket</span></li>
              <li><span className="itile"><svg className="ic" aria-hidden="true"><use href="#i-chart-column"/></svg></span><b>Clientes e relatórios</b><p>Histórico de compras de cada pessoa, ranking de clientes e relatório de vendas.</p><span className="cmd">/vendas</span></li>
              <li><span className="itile"><svg className="ic" aria-hidden="true"><use href="#i-megaphone"/></svg></span><b>Mensagens e anúncios</b><p>Mande mensagem direta para clientes e publique anúncios com botões e imagens.</p><span className="cmd">/anunciar</span></li>
            </ul>
          </div>
          <div className="eco-group">
            <h3>Automatizar</h3>
            <ul>
              <li><span className="itile"><svg className="ic" aria-hidden="true"><use href="#i-repeat"/></svg></span><b>Automações do servidor</b><p>Repostar painéis, limpar canais, abrir e fechar canais, avisar quando o estoque volta e pedir avaliação depois da compra.</p><span className="cmd">/automacoes</span></li>
              <li><span className="itile"><svg className="ic" aria-hidden="true"><use href="#i-bot"/></svg></span><b>Bot com a sua marca</b><p>Nome, avatar e status próprios. No plano Completo a loja roda num bot exclusivo.</p><span className="cmd">/bot</span></li>
              <li><span className="itile"><svg className="ic" aria-hidden="true"><use href="#i-user-check"/></svg></span><b>Verificação de membros</b><p>Membros se verificam com a conta do Discord e você pode trazê-los de volta se o servidor cair.<span className="tag">Completo + add-on</span></p><span className="cmd">/verificacao</span></li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
