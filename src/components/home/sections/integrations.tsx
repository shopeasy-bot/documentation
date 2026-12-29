/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from "react"
import { RevealGroup, RevealItem } from "../motion"
import { SectionHead } from "../section-head"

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
    logo: <span className="lp-logo soft"><img src="/brand/logos/engaja.svg" alt="" /></span>,
    tag: { text: "a partir do Essencial", tone: "mint" },
    text: "Seguidores, inscritos, curtidas e visualizações. O pedido sai da sua conta Engaja e o status chega sozinho.",
  },
  {
    name: "Impulsos do Discord",
    kind: "Entrega automática",
    logo: <span className="lp-logo"><img src="/brand/logos/discord.svg" alt="" /></span>,
    tag: { text: "add-on, R$ 4,90/mês" },
    text: "O cliente cola o convite do servidor e recebe os impulsos automaticamente.",
  },
  {
    name: "WhatsApp",
    kind: "Avisos de venda",
    logo: <span className="lp-logo"><img src="/brand/logos/whatsapp.svg" alt="" /></span>,
    tag: { text: "a partir do Profissional", tone: "mint" },
    text: "Uma mensagem no seu WhatsApp a cada venda aprovada.",
  },
  {
    name: "API pública e webhooks",
    kind: "Para desenvolvedores",
    logo: <span className="lp-logo icon"><svg className="ic" aria-hidden="true"><use href="#i-webhook" /></svg></span>,
    text: "Chaves com permissões por recurso para ligar o ShopEasy ao seu sistema.",
  },
  {
    name: "Roblox",
    kind: "Entrega automática",
    logo: <span className="lp-logo"><img src="/brand/logos/roblox.svg" alt="" /></span>,
    tag: { text: "em breve", tone: "soon" },
    text: "Venda automatizada de Robux e itens do Roblox.",
  },
  {
    name: "Free Fire",
    kind: "Entrega automática",
    logo: <span className="lp-logo dark"><img src="/brand/logos/freefire.png" alt="" /></span>,
    tag: { text: "em breve", tone: "soon" },
    text: "Diamantes, passe elite, contas e curtidas do Free Fire.",
  },
]

/** Home — integrações: serviços que o ShopEasy aciona sozinho depois da venda. */
export function IntegrationsSection() {
  return (
    <section className="lp-integ" id="integracoes" aria-labelledby="integ-title">
      <div className="wrap">
        <SectionHead id="integ-title" title={<>O pagamento cai,<br /> o resto acontece sozinho.</>}
          text="Serviços que o ShopEasy aciona quando a venda é aprovada, sem você abrir outro painel." />
        <RevealGroup as="ul" className="lp-integ-grid">
          {INTEGRATIONS.map((item) => (
            <RevealItem as="li" key={item.name} className={item.tag?.tone === "soon" ? "soon" : undefined}>
              {item.logo}
              <div>
                <span className="lp-integ-kind">{item.kind}</span>
                <b>{item.name}</b>
                <p>{item.text}</p>
              </div>
              {item.tag ? <span className={`lp-tag${item.tag.tone ? ` ${item.tag.tone}` : ""}`}>{item.tag.text}</span> : null}
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
