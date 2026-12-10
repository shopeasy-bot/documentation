/* eslint-disable @next/next/no-img-element */
/** Home — integrações. */
export function IntegrationsSection() {
  return (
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
  )
}
