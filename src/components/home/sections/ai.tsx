/** Home — ia. */
export function AiSection() {
  return (
    <section className="ai on-dark" id="ia" aria-labelledby="ai-title">
      <div className="wrap">
        <div className="ai-copy">
          <h2 id="ai-title" className="h2">Seu atendente que não dorme e não inventa resposta.</h2>
          <p className="lead">A IA de atendimento lê seus produtos, estoque e o que você ensinar sobre a loja. Responde clientes por menção, nos canais que você escolher e dentro dos tickets. Quando não sabe, chama a equipe.</p>
          <div className="tokens">
            <span className="cond num">200 mil</span>
            <p>tokens grátis toda segunda-feira<small>Uma conversa curta usa de 1 a 3 mil. Se precisar de mais, pacotes a partir de R$ 1,00 por milhão.</small></p>
          </div>
          <div className="ai-points">
            <div><svg className="ic" aria-hidden="true"><use href="#i-brain-circuit"/></svg><b>Aprende com a sua loja</b><p>Prazos, formas de pagamento, trocas e perguntas frequentes que você cadastra.</p></div>
            <div><svg className="ic" aria-hidden="true"><use href="#i-headset"/></svg><b>Passa para humanos</b><p>O que ela não souber vai para a equipe, mencionando o cargo que você escolher.</p></div>
            <div><svg className="ic" aria-hidden="true"><use href="#i-shield-check"/></svg><b>Protegida contra abuso</b><p>Anti-spam por cliente e respostas que nunca marcam @everyone.</p></div>
            <div><svg className="ic" aria-hidden="true"><use href="#i-message-square-text"/></svg><b>Teste antes de ligar</b><p>Veja como ela responderia a um cliente antes de colocar no servidor.</p></div>
          </div>
        </div>

        <div className="ai-chat">
          <div className="window">
            <div className="window-bar"><span className="hash">#</span>ticket-0193<span className="topic">Atendimento da Pixel Store</span></div>
            <div className="window-body dc" style={{ minHeight: "0" }}>
              <div className="dc-msg">
                <div className="dc-avatar user">M</div>
                <div><div className="dc-head"><span className="dc-name">marina</span><span className="dc-time">Hoje às 23:47</span></div>
                <p className="dc-body">oi, ainda tem o pacote de texturas? aceita cartão?</p></div>
              </div>
              <div className="dc-msg">
                <div className="dc-avatar"><svg style={{ color: "var(--mint)" }}><use href="#logo"/></svg></div>
                <div><div className="dc-head"><span className="dc-name">Pixel Store</span><span className="dc-app">✓ APP</span><span className="dc-time">Hoje às 23:47</span></div>
                <p className="dc-body">Oi, Marina! Tem sim: restam <b>14 unidades</b> do Pacote de texturas Pro, por <b>R$ 34,90</b>. Você pode pagar com PIX ou cartão. É só clicar em Comprar no canal <span className="dc-channel">#loja</span>.</p></div>
              </div>
              <div className="dc-msg">
                <div className="dc-avatar user">M</div>
                <div><div className="dc-head"><span className="dc-name">marina</span><span className="dc-time">Hoje às 23:48</span></div>
                <p className="dc-body">e se a textura não funcionar na minha versão, vcs trocam?</p></div>
              </div>
              <div className="dc-msg">
                <div className="dc-avatar"><svg style={{ color: "var(--mint)" }}><use href="#logo"/></svg></div>
                <div><div className="dc-head"><span className="dc-name">Pixel Store</span><span className="dc-app">✓ APP</span><span className="dc-time">Hoje às 23:48</span></div>
                <p className="dc-body">Não tenho essa informação, então não quero te passar algo errado. Chamei a <span className="dc-mention">@Equipe</span>, que responde aqui mesmo neste ticket.</p></div>
              </div>
              <div className="dc-msg" style={{ paddingTop: "2px" }}>
                <div></div>
                <div className="dc-small"><span className="typing" aria-hidden="true"><i></i><i></i><i></i></span> <b style={{ color: "#dbdee1" }}>rafa (Equipe)</b> está digitando…</div>
              </div>
            </div>
          </div>
        </div>

        <p className="ai-also">
          <span><b>Atendimento com IA</b> no plano Completo, com bot exclusivo.</span>
          <span><b>Gerar produto com IA</b>: título, descrição e preço a partir de uma frase.</span>
          <span><b>Resumo semanal</b> das suas vendas escrito pela IA.</span>
        </p>
      </div>
    </section>
  )
}
