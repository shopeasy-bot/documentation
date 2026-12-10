/** Home — IA de atendimento: conversa real no Discord + o que a IA consultou para responder. */
const Bot = () => (
  <div className="dc-avatar"><svg style={{ color: "var(--mint)" }}><use href="#logo" /></svg></div>
)

export function AiSection() {
  return (
    <section className="ai on-dark" id="ia" aria-labelledby="ai-title">
      <div className="wrap">
        <div className="ai-head">
          <span className="ai-kicker"><svg className="ic" aria-hidden="true"><use href="#i-brain-circuit" /></svg>IA de atendimento</span>
          <h2 id="ai-title" className="h2">Seu atendente que não dorme e não inventa resposta.</h2>
          <p className="lead">Ela lê seus produtos, o estoque e o que você ensinar sobre a loja. Responde por menção, nos canais que você escolher e dentro dos tickets. Quando não sabe, chama a equipe.</p>
        </div>

        <div className="ai-tokens">
          <span className="cond num">200 mil</span>
          <p><b>tokens grátis toda segunda-feira</b>Uma conversa curta usa de 1 a 3 mil. Precisa de mais? Pacotes a partir de R$ 1,00 por milhão.</p>
        </div>

        <div className="ai-demo">
          <div className="window ai-chat">
            <div className="window-bar"><span className="hash">#</span>ticket-0193<span className="topic">Atendimento da Pixel Store</span></div>
            <div className="window-body dc">
              <div className="dc-msg">
                <div className="dc-avatar person">M</div>
                <div><div className="dc-head"><span className="dc-name">marina</span><span className="dc-time">Hoje às 23:47</span></div>
                <p className="dc-body">oi, ainda tem o pacote de texturas? aceita cartão?</p></div>
              </div>
              <div className="dc-msg">
                <Bot />
                <div><div className="dc-head"><span className="dc-name">Pixel Store</span><span className="dc-app">✓ APP</span><span className="dc-time">Hoje às 23:47</span></div>
                <p className="dc-body">Oi, Marina! Tem sim: restam <b>14 unidades</b> do Pacote de texturas Pro, por <b>R$ 34,90</b>. Dá para pagar com PIX ou cartão. É só clicar em Comprar no canal <span className="dc-channel">#loja</span>.</p></div>
              </div>
              <div className="dc-msg">
                <div className="dc-avatar person">M</div>
                <div><div className="dc-head"><span className="dc-name">marina</span><span className="dc-time">Hoje às 23:48</span></div>
                <p className="dc-body">e se a textura não funcionar na minha versão, vcs trocam?</p></div>
              </div>
              <div className="dc-msg">
                <Bot />
                <div><div className="dc-head"><span className="dc-name">Pixel Store</span><span className="dc-app">✓ APP</span><span className="dc-time">Hoje às 23:48</span></div>
                <p className="dc-body">Não tenho essa informação e não quero te passar algo errado. Chamei a <span className="dc-mention">@Equipe</span>, que responde aqui mesmo neste ticket.</p></div>
              </div>
              <div className="dc-msg dc-typing">
                <div></div>
                <div className="dc-small"><span className="typing" aria-hidden="true"><i></i><i></i><i></i></span> <b>rafa (Equipe)</b> está digitando…</div>
              </div>
            </div>
          </div>

          <aside className="ai-trace" aria-label="O que a IA consultou antes de responder">
            <p className="ai-trace-title">Antes de responder, ela conferiu</p>
            <ol>
              <li className="ok"><span>Produto</span><b>Pacote de texturas Pro</b><small>14 em estoque · R$ 34,90</small></li>
              <li className="ok"><span>Pagamento</span><b>PIX e cartão ativos</b><small>nas configurações da loja</small></li>
              <li className="miss"><span>Trocas</span><b>Nada cadastrado sobre isso</b><small>então não respondeu por conta própria</small></li>
              <li className="hand"><span>Equipe</span><b>Marcou @Equipe no ticket</b><small>o cargo que você escolheu</small></li>
            </ol>
          </aside>
        </div>

        <ul className="ai-points">
          <li><svg className="ic" aria-hidden="true"><use href="#i-brain-circuit" /></svg><b>Aprende com a sua loja</b><p>Prazos, formas de pagamento, trocas e perguntas frequentes que você cadastra.</p></li>
          <li><svg className="ic" aria-hidden="true"><use href="#i-headset" /></svg><b>Passa para humanos</b><p>O que ela não souber vai para a equipe, mencionando o cargo que você escolher.</p></li>
          <li><svg className="ic" aria-hidden="true"><use href="#i-shield-check" /></svg><b>Protegida contra abuso</b><p>Anti-spam por cliente e respostas que nunca marcam @everyone.</p></li>
          <li><svg className="ic" aria-hidden="true"><use href="#i-message-square-text" /></svg><b>Teste antes de ligar</b><p>Veja como ela responderia a um cliente antes de colocar no servidor.</p></li>
        </ul>

        <div className="ai-more">
          <article className="ai-tool">
            <span className="ai-tool-label"><svg className="ic" aria-hidden="true"><use href="#i-package-check" /></svg>Gerar produto com IA</span>
            <p className="ai-tool-in">“pack de texturas 4k pra minecraft, 35 reais”</p>
            <div className="ai-tool-out">
              <b>Pacote de texturas Pro</b>
              <span>512 texturas em 4K para Minecraft, com atualizações grátis.</span>
              <em className="num">R$ 34,90</em>
            </div>
            <p className="ai-tool-note">Título, descrição e preço a partir de uma frase.</p>
          </article>
          <article className="ai-tool">
            <span className="ai-tool-label"><svg className="ic" aria-hidden="true"><use href="#i-chart-column" /></svg>Resumo semanal</span>
            <div className="ai-tool-out">
              <span>Sua semana fechou com <b className="num">41 vendas</b> e <b className="num">R$ 1.284,50</b>, 18% acima da anterior. O mais vendido foi o Pacote de texturas Pro.</span>
            </div>
            <p className="ai-tool-note">A IA escreve um resumo das suas vendas toda semana.</p>
          </article>
          <div className="ai-plan">
            <span className="tag mint">Plano Completo</span>
            <p>O atendimento com IA roda no seu <b>bot exclusivo</b>, com o nome e o avatar da sua loja.</p>
            <a className="btn btn-mint" href="/plans">Ver o plano Completo</a>
          </div>
        </div>
      </div>
    </section>
  )
}
