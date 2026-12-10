/* eslint-disable @next/next/no-img-element */
import { HomeInteractions } from "./home-interactions"
import { HomeFaq } from "./home-faq"

/** Homepage (direção "Comprovante", v3 aprovada em 10/12/2026). Estrutura idêntica ao mockup em design-preview/. */
export function HomeSections() {
  return (
    <>
    <div id="topo">

{/* HERO */}
<section className="hero" aria-labelledby="hero-title">
  <div className="wrap">
    <div className="hero-copy">
      <h1 id="hero-title" className="display">A loja do seu servidor, funcionando sozinha.</h1>
      <p className="lead">O ShopEasy recebe o pagamento, entrega o produto na DM do cliente e responde dúvidas com IA. Você acompanha tudo pelo Discord ou pela dashboard.</p>
      <div className="hero-actions">
        <a className="btn btn-ink btn-lg" href="/invite"><svg className="ic" aria-hidden="true"><use href="#i-rocket"/></svg>Iniciar sua loja agora</a>
        <a className="link" href="#como-funciona">Ver como funciona</a>
      </div>
      <ul className="hero-points"><li><svg className="ic" aria-hidden="true"><use href="#i-circle-check"/></svg>Grátis para começar, sem cartão</li><li><svg className="ic" aria-hidden="true"><use href="#i-badge-percent"/></svg>0% de comissão do ShopEasy</li><li><svg className="ic" aria-hidden="true"><use href="#i-zap"/></svg>Entrega automática na DM</li></ul>
    </div>

    <div className="hero-stage" aria-label="Exemplo de venda no Discord">
      <div className="dc hero-product">
        <div className="dc-msg">
          <div className="dc-avatar"><svg style={{ color: "var(--mint)" }}><use href="#logo"/></svg></div>
          <div>
            <div className="dc-head"><span className="dc-name">Pixel Store</span><span className="dc-app">✓ APP</span><span className="dc-time">Hoje às 14:01</span></div>
            <div className="dc-container">
              <div className="prod-top">
                <div>
                  <h4>Pacote de texturas Pro</h4>
                  <p className="dc-quote" style={{ marginTop: "8px" }}>512 texturas em 4K para Minecraft, com atualizações grátis.</p>
                </div>
                <div className="thumb" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><path d="M12 2 3 7v10l9 5 9-5V7z"/><path d="m3 7 9 5 9-5M12 12v10"/></svg></div>
              </div>
              <div className="price num">R$ 34,90</div>
              <div className="stock">14 unidades disponíveis</div>
              <div className="dc-row"><span className="dc-btn green press"><svg className="ic" style={{ width: "16px", height: "16px" }} aria-hidden="true"><use href="#i-shopping-cart"/></svg>Comprar</span><span className="dc-btn">Detalhes</span></div>
            </div>
          </div>
        </div>
      </div>

      <article className="receipt" aria-label="Linha do tempo de uma venda">
        <div className="receipt-head"><strong>Venda #48.213</strong><span>Pixel Store</span></div>
        <ol>
          <li><time>14:02:07</time><span>Cliente clicou em <b>Comprar</b></span></li>
          <li><time>14:02:08</time><span>Carrinho privado aberto em <b>#carrinho-lucas</b></span></li>
          <li><time>14:02:15</time><span>PIX gerado no Mercado Pago</span></li>
          <li className="ok"><time>14:02:41</time><span><b>Pagamento aprovado</b></span></li>
          <li className="ok"><time>14:02:42</time><span><b>Produto entregue</b> na DM do cliente</span></li>
          <li><time>14:02:42</time><span>Cargo de cliente entregue</span></li>
          <li><time>14:02:43</time><span>Alerta de venda no seu celular</span></li>
        </ol>
        <div className="receipt-total">
          <span><small>Do clique à entrega</small><span className="cond num" style={{ fontSize: "30px" }}>35 s</span></span>
          <span style={{ textAlign: "right" }}><small>Total</small><span className="cond num">R$ 34,90</span></span>
        </div>
        <p className="receipt-foot">Sem ninguém da equipe online.</p>
      </article>
    </div>
  </div>
</section>

{/* GATEWAYS */}
<section className="brands" aria-labelledby="brands-title">
  <div className="wrap">
    <p id="brands-title">Receba pelos gateways que você já usa. PIX, cartão e cripto.</p>
    <ul className="chips">
        <li className="chip "><img src="/brand/logos/pix.svg" alt=""/>Pix</li>
        <li className="chip "><img src="/brand/logos/mercadopago.svg" alt=""/>Mercado Pago</li>
        <li className="chip  wm"><img src="/brand/logos/efi.svg" alt="Efí Bank"/></li>
        <li className="chip "><img src="/brand/logos/asaas.png" alt=""/>Asaas</li>
        <li className="chip dark"><img src="/brand/logos/pagseguro.svg" alt=""/>PagSeguro</li>
        <li className="chip "><img src="/brand/logos/stripe.svg" alt=""/>Stripe</li>
        <li className="chip "><img src="/brand/logos/misticpay.png" alt=""/>MisticPay</li>
        <li className="chip "><img src="/brand/logos/pushinpay.png" alt=""/>PushinPay</li>
        <li className="chip "><img src="/brand/logos/purincash.png" alt=""/>PurinCash</li>
        <li className="chip dark wm wm"><img src="/brand/logos/nowpayments.svg" alt="NOWPayments"/></li>
        <li className="chip "><img src="/brand/logos/cryptomus-mark.svg" alt=""/>Cryptomus</li>
        <li className="chip "><img src="/brand/logos/bitcoin.svg" alt=""/>Bitcoin</li>
    </ul>
  </div>
</section>

{/* NÚMEROS */}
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

{/* COMO FUNCIONA */}
<section className="flow" id="como-funciona" aria-labelledby="flow-title">
  <div className="wrap">
    <div className="flow-head">
      <h2 id="flow-title" className="h2">Do clique em Comprar até a DM do cliente.</h2>
      <p className="lead">Cada venda acontece dentro do seu servidor, sem site externo e sem você precisar estar online.</p>
    </div>

    <ol className="flow-steps" role="tablist" aria-label="Etapas da venda">
      <li><button role="tab" id="t1" aria-controls="p1" aria-selected="true"><span className="n">1</span><span className="t">O cliente escolhe o produto</span><span className="d">Você publica o produto num canal com <b>/produto criar</b>. O painel mostra preço, estoque e o botão de compra.</span></button></li>
      <li><button role="tab" id="t2" aria-controls="p2" aria-selected="false" tabIndex={-1}><span className="n">2</span><span className="t">Um carrinho privado abre</span><span className="d">O bot cria um canal só para aquele cliente, onde ele ajusta a quantidade e aplica cupom.</span></button></li>
      <li><button role="tab" id="t3" aria-controls="p3" aria-selected="false" tabIndex={-1}><span className="n">3</span><span className="t">Ele paga como preferir</span><span className="d">PIX, cartão, cripto ou saldo da loja. O valor é calculado pelo ShopEasy, não pelo cliente.</span></button></li>
      <li><button role="tab" id="t4" aria-controls="p4" aria-selected="false" tabIndex={-1}><span className="n">4</span><span className="t">O produto chega na hora</span><span className="d">Assim que o gateway confirma, o bot entrega o item do estoque na DM e registra a venda.</span></button></li>
    </ol>

    <div className="flow-screen">
      <div className="window">
        <div className="window-bar" id="win-title"><span className="hash">#</span><span id="win-channel">loja</span><span className="topic" id="win-topic">Produtos da Pixel Store</span></div>
        <div className="window-body dc">

          <div className="panel" id="p1" role="tabpanel" aria-labelledby="t1">
            <div className="dc-msg">
              <div className="dc-avatar"><svg style={{ color: "var(--mint)" }}><use href="#logo"/></svg></div>
              <div>
                <div className="dc-head"><span className="dc-name">Pixel Store</span><span className="dc-app">✓ APP</span><span className="dc-time">Hoje às 14:01</span></div>
                <div className="dc-container">
                  <div className="prod-top">
                    <div><h4>Pacote de texturas Pro</h4><p className="dc-quote" style={{ marginTop: "8px" }}>512 texturas em 4K para Minecraft, com atualizações grátis.</p></div>
                    <div className="thumb" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><path d="M12 2 3 7v10l9 5 9-5V7z"/><path d="m3 7 9 5 9-5M12 12v10"/></svg></div>
                  </div>
                  <div className="price num">R$ 34,90</div>
                  <div className="stock">14 unidades disponíveis</div>
                  <div className="dc-row"><span className="dc-btn green"><svg className="ic" style={{ width: "16px", height: "16px" }} aria-hidden="true"><use href="#i-shopping-cart"/></svg>Comprar</span><span className="dc-btn">Detalhes</span></div>
                </div>
              </div>
            </div>
            <div className="dc-msg">
              <div className="dc-avatar"><svg style={{ color: "var(--mint)" }}><use href="#logo"/></svg></div>
              <div>
                <div className="dc-head"><span className="dc-name">Pixel Store</span><span className="dc-app">✓ APP</span><span className="dc-time">Hoje às 14:01</span></div>
                <div className="dc-container" style={{ borderLeftColor: "#f0b232" }}>
                  <h4>Skin pack Halloween</h4>
                  <div className="price num" style={{ fontSize: "18px" }}>R$ 12,00 <span className="dc-small" style={{ textDecoration: "line-through", fontWeight: "400" }}>R$ 15,00</span></div>
                  <div className="dc-row"><span className="dc-btn green"><svg className="ic" style={{ width: "16px", height: "16px" }} aria-hidden="true"><use href="#i-shopping-cart"/></svg>Comprar</span></div>
                </div>
              </div>
            </div>
          </div>

          <div className="panel" id="p2" role="tabpanel" aria-labelledby="t2" hidden>
            <div className="dc-msg">
              <div className="dc-avatar"><svg style={{ color: "var(--mint)" }}><use href="#logo"/></svg></div>
              <div>
                <div className="dc-head"><span className="dc-name">Pixel Store</span><span className="dc-app">✓ APP</span><span className="dc-time">Hoje às 14:02</span></div>
                <p className="dc-body"><span className="dc-mention">@lucas</span> seu carrinho está pronto.</p>
                <div className="dc-container">
                  <h4>Carrinho</h4>
                  <div className="sep"></div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px" }}>
                    <div><b style={{ color: "#f2f3f5" }}>Pacote de texturas Pro</b><div className="dc-small num">R$ 34,90 cada</div></div>
                    <div className="qty" aria-label="Quantidade 1"><span>−</span><span>1</span><span>+</span></div>
                  </div>
                  <div className="sep"></div>
                  <dl className="kv"><dt>Subtotal</dt><dd className="num">R$ 34,90</dd><dt>Cupom</dt><dd>nenhum</dd><dt>Total</dt><dd className="num"><b>R$ 34,90</b></dd></dl>
                  <div className="dc-row"><span className="dc-btn green">Ir para o pagamento</span><span className="dc-btn">Aplicar cupom</span><span className="dc-btn">Cancelar</span></div>
                </div>
              </div>
            </div>
          </div>

          <div className="panel" id="p3" role="tabpanel" aria-labelledby="t3" hidden>
            <div className="dc-msg">
              <div className="dc-avatar"><svg style={{ color: "var(--mint)" }}><use href="#logo"/></svg></div>
              <div>
                <div className="dc-head"><span className="dc-name">Pixel Store</span><span className="dc-app">✓ APP</span><span className="dc-time">Hoje às 14:02</span></div>
                <div className="dc-container">
                  <h4>Como você quer pagar?</h4>
                  <div className="methods" role="presentation">
                    <div className="on"><i></i>PIX <span className="dc-small" style={{ marginLeft: "auto" }}>aprovação na hora</span></div>
                    <div><i></i>Cartão de crédito</div>
                    <div><i></i>Cripto</div>
                    <div><i></i>Saldo da loja <span className="dc-small num" style={{ marginLeft: "auto" }}>R$ 8,00 disponível</span></div>
                  </div>
                  <div className="pix">
                    <svg id="qr" viewBox="0 0 29 29" shapeRendering="crispEdges" aria-label="QR Code do PIX (ilustrativo)"></svg>
                    <div>
                      <b style={{ color: "#f2f3f5" }} className="num">R$ 34,90</b>
                      <div className="dc-small">Expira em 10 minutos</div>
                      <div className="dc-code">00020126580014br.gov.bcb.pix…</div>
                      <div className="dc-row"><span className="dc-btn blurple">Copiar código</span><span className="dc-btn">Verificar pagamento</span></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="panel" id="p4" role="tabpanel" aria-labelledby="t4" hidden>
            <div className="dc-msg">
              <div className="dc-avatar"><svg style={{ color: "var(--mint)" }}><use href="#logo"/></svg></div>
              <div>
                <div className="dc-head"><span className="dc-name">Pixel Store</span><span className="dc-app">✓ APP</span><span className="dc-time">Hoje às 14:02</span></div>
                <div className="dc-container">
                  <h4>✅ Pagamento aprovado</h4>
                  <p className="dc-small" style={{ marginTop: "4px" }}>Obrigado pela compra na Pixel Store.</p>
                  <div className="sep"></div>
                  <b style={{ color: "#f2f3f5" }}>Pacote de texturas Pro</b>
                  <div className="dc-code">Download: pixelstore.gg/d/7K2M-Q9WD<br/>Licença: PXP-7K2M-Q9WD-4TZA</div>
                  <div className="sep"></div>
                  <p className="dc-small">Pedido #48.213 · pago com PIX · entregue às 14:02</p>
                  <div className="dc-row"><span className="dc-btn">⭐ Avaliar compra</span><span className="dc-btn">Abrir ticket</span></div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  </div>
</section>

{/* ECOSSISTEMA */}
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

{/* IA */}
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

{/* DASHBOARD */}
<section className="dash" aria-labelledby="dash-title">
  <div className="wrap">
    <div className="dash-copy">
      <h2 id="dash-title" className="h2">Pelo Discord ou pela dashboard.</h2>
      <p className="lead">Produtos, vendas, pagamentos e marketplace também ficam na dashboard web, com gráficos de vendas e acesso pelo celular.</p>
      <ul>
        <li>Vendas e pedidos <span>receita, ticket médio, pendentes</span></li>
        <li>Produtos e estoque <span>criar, editar, repor</span></li>
        <li>Pagamentos <span>conecte gateways</span></li>
        <li>Marketplace <span>publicação e análise</span></li>
        <li>Alertas de venda <span>navegador e WhatsApp</span></li>
      </ul>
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

{/* MARKETPLACE */}
<section className="market" id="marketplace" aria-labelledby="market-title">
  <div className="wrap">
    <p className="market-word" aria-hidden="true">shopeasy<span>.sale</span></p>
    <div className="market-copy">
      <h2 id="market-title" className="h2">Clientes que ainda não estão no seu servidor.</h2>
      <p className="lead">O marketplace público do ShopEasy mostra seus produtos para quem busca no site. A compra continua no seu servidor, pelo mesmo carrinho.</p>
      <ol className="market-steps">
        <li>Você publica o produto pela dashboard ou pelo bot.</li>
        <li>A análise automática aprova em poucos minutos.</li>
        <li>O comprador encontra o anúncio e clica em “Entrar no servidor para comprar”.</li>
        <li>Ele entra no seu servidor e compra como qualquer cliente.</li>
      </ol>
      <div className="hero-actions">
        <a className="btn btn-ink" href="https://shopeasy.sale">Explorar o marketplace</a>
        <span className="tag mint">A partir do Essencial</span>
      </div>
    </div>
    <div className="market-shot">
      <figure>
        <div className="browser" aria-hidden="true"><i></i><i></i><i></i><span>shopeasy.sale</span></div>
        <img src="/images/marketplace/site-produto.png" alt="Página de um produto no marketplace shopeasy.sale com preço, desconto e botão para entrar no servidor" width="1440" height="590"/>
      </figure>
      <figcaption>Cada anúncio tem página própria, prévia para compartilhar e o selo de vendas da loja.</figcaption>
    </div>
  </div>
</section>

{/* PAGAMENTOS */}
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

{/* SEGURANÇA */}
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

{/* INTEGRAÇÕES */}
<section className="integ" aria-labelledby="integ-title">
  <div className="wrap">
    <div className="integ-head">
      <h2 id="integ-title" className="h2">Venda também o que não está no seu estoque.</h2>
      <p className="lead">Integrações fazem o pedido no serviço parceiro assim que o pagamento é aprovado. O cliente recebe sem você mexer em nada.</p>
    </div>
    <ul className="integ-list">
      <li><span className="lg soft"><img src="/brand/logos/engaja.svg" alt=""/></span><b>Engaja Já</b><span className="tag mint">a partir do Essencial</span><p>Seguidores, inscritos, curtidas e visualizações. O pedido sai da sua conta Engaja e o status chega sozinho.</p></li>
      <li><span className="lg "><img src="/brand/logos/discord.svg" alt=""/></span><b>Impulsos do Discord</b><span className="tag">add-on, R$ 4,90/mês</span><p>O cliente cola o convite do servidor e recebe os impulsos automaticamente.</p></li>
      <li><span className="lg "><img src="/brand/logos/roblox.svg" alt=""/></span><b>Roblox</b><span className="tag soon">em breve</span><p>Venda automatizada de Robux e itens do Roblox.</p></li>
      <li><span className="lg dark wm"><img src="/brand/logos/freefire.png" alt=""/></span><b>Free Fire</b><span className="tag soon">em breve</span><p>Diamantes, passe elite, contas e curtidas do Free Fire.</p></li>
      <li><span className="lg icon"><svg className="ic" aria-hidden="true"><use href="#i-webhook"/></svg></span><b>API pública e webhooks</b><p>Chaves com permissões por recurso para ligar o ShopEasy ao seu sistema.</p></li>
      <li><span className="lg "><img src="/brand/logos/whatsapp.svg" alt=""/></span><b>WhatsApp</b><span className="tag mint">a partir do Profissional</span><p>Uma mensagem no seu WhatsApp a cada venda aprovada.</p></li>
    </ul>
  </div>
</section>

{/* PLANOS */}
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

<HomeFaq />

{/* CTA FINAL */}
<section className="close" aria-labelledby="close-title">
  <div className="wrap">
    <h2 id="close-title" className="display">Sua loja pode estar vendendo hoje à noite.</h2>
    <div className="close-side">
      <p>Adicione o bot, cadastre um produto e escolha como receber. O guia de primeiros passos leva uns dez minutos.</p>
      <div className="hero-actions">
        <a className="btn btn-ink btn-lg" href="/invite"><svg className="ic" aria-hidden="true"><use href="#i-rocket"/></svg>Iniciar sua loja agora</a>
        <a className="link" href="/plans">Conhecer os planos</a>
      </div>
    </div>
  </div>
</section>

</div>
    <HomeInteractions />
    </>
  )
}
