/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from "react"

type Integration = {
  name: string
  kind: string
  logo: ReactNode
  tag?: { text: string; tone?: "mint" | "soon" }
  text: string
}

const INTEGRATIONS: Integration[] = [
  {
    name: "Engaja Já",
    kind: "Entrega automática",
    logo: <span className="lg soft"><img src="/brand/logos/engaja.svg" alt="" /></span>,
    tag: { text: "a partir do Essencial", tone: "mint" },
    text: "Seguidores, inscritos, curtidas e visualizações. O pedido sai da sua conta Engaja e o status chega sozinho.",
  },
  {
    name: "Impulsos do Discord",
    kind: "Entrega automática",
    logo: <span className="lg"><img src="/brand/logos/discord.svg" alt="" /></span>,
    tag: { text: "add-on, R$ 4,90/mês" },
    text: "O cliente cola o convite do servidor e recebe os impulsos automaticamente.",
  },
  {
    name: "WhatsApp",
    kind: "Avisos de venda",
    logo: <span className="lg"><img src="/brand/logos/whatsapp.svg" alt="" /></span>,
    tag: { text: "a partir do Profissional", tone: "mint" },
    text: "Uma mensagem no seu WhatsApp a cada venda aprovada.",
  },
  {
    name: "API pública e webhooks",
    kind: "Para desenvolvedores",
    logo: <span className="lg icon"><svg className="ic" aria-hidden="true"><use href="#i-webhook" /></svg></span>,
    text: "Chaves com permissões por recurso para ligar o ShopEasy ao seu sistema.",
  },
  {
    name: "Roblox",
    kind: "Entrega automática",
    logo: <span className="lg"><img src="/brand/logos/roblox.svg" alt="" /></span>,
    tag: { text: "em breve", tone: "soon" },
    text: "Venda automatizada de Robux e itens do Roblox.",
  },
  {
    name: "Free Fire",
    kind: "Entrega automática",
    logo: <span className="lg dark wm"><img src="/brand/logos/freefire.png" alt="" /></span>,
    tag: { text: "em breve", tone: "soon" },
    text: "Diamantes, passe elite, contas e curtidas do Free Fire.",
  },
]

/** Home — integrações: serviços que o ShopEasy aciona sozinho depois da venda. */
export function IntegrationsSection() {
  return (
    <section className="integ" id="integracoes" aria-labelledby="integ-title">
      <div className="wrap">
        <div className="integ-head">
          <h2 id="integ-title" className="h2">Integrações</h2>
          <p className="lead">Serviços que o ShopEasy aciona sozinho quando o pagamento é aprovado: entrega o pedido no parceiro, avisa você da venda ou conversa com o seu sistema.</p>
        </div>
        <ul className="integ-grid">
          {INTEGRATIONS.map((item) => (
            <li key={item.name} className={item.tag?.tone === "soon" ? "soon" : undefined}>
              <div className="integ-top">
                {item.logo}
                {item.tag ? <span className={`tag${item.tag.tone ? ` ${item.tag.tone}` : ""}`}>{item.tag.text}</span> : null}
              </div>
              <span className="integ-kind">{item.kind}</span>
              <b>{item.name}</b>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
