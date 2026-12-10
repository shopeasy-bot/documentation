import type { Metadata } from "next"
import type { ReactNode } from "react"
import { CrispTrigger } from "@/components/crisp"
import { CONTACT_EMAIL, DISCORD_SUPPORT_URL, WHATSAPP_SUPPORT_URL } from "@/lib/contacts"
import { PageHero } from "@/components/site/site-shell"
import { Icon } from "@/components/site/icon"

export const metadata: Metadata = {
  title: "Suporte - ShopEasy",
  description: "Precisa de ajuda? Fale com o suporte do ShopEasy.",
  openGraph: {
    title: "Suporte - ShopEasy",
    description: "Precisa de ajuda? Fale com o suporte do ShopEasy.",
    url: `${process.env.NEXT_PUBLIC_SITE_URL}/support`,
  },
}

type Channel = { icon: ReactNode; title: string; description: string; label: string; href?: string }

const discordIcon = <svg className="ic" aria-hidden="true"><use href="#discord" /></svg>

const channels: Channel[] = [
  { icon: discordIcon, title: "Servidor do Discord", description: "Abra um ticket no servidor oficial e fale com a equipe.", href: DISCORD_SUPPORT_URL, label: "Abrir ticket" },
  { icon: <Icon name="chat" />, title: "Chat no site", description: "Converse agora pelo chat aqui do site.", label: "Abrir o chat" },
  { icon: <img src="/brand/logos/whatsapp.svg" alt="" />, title: "WhatsApp", description: "Atendimento individual no seu WhatsApp.", href: WHATSAPP_SUPPORT_URL, label: "Chamar no WhatsApp" },
  { icon: <Icon name="book" />, title: "Documentação", description: "Passo a passo de cada comando e recurso do ShopEasy.", href: "/docs", label: "Ler a documentação" },
  { icon: <Icon name="mail" />, title: "E-mail", description: "Para assuntos comerciais e parcerias.", href: `mailto:${CONTACT_EMAIL}`, label: "Enviar e-mail" },
]

export default function SupportPage() {
  return (
    <main>
      <PageHero
        narrow
        title="Como podemos ajudar?"
        lead="Escolha o canal que combina com a sua dúvida. Em horário comercial, as mensagens são respondidas em até 2 horas."
      />
      <section className="page">
        <div className="wrap">
          <ul className="channels">
            {channels.map((c) => {
              const body = (
                <>
                  <span className="ch-ic">{c.icon}</span>
                  <span className="ch-text"><b>{c.title}</b><span className="muted">{c.description}</span></span>
                  <span className="ch-go">{c.label}<Icon name="arrow-right" /></span>
                </>
              )
              const external = c.href?.startsWith("http") || c.href?.startsWith("mailto")
              return (
                <li key={c.title}>
                  {c.href ? (
                    <a className="channel" href={c.href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{body}</a>
                  ) : (
                    <CrispTrigger className="channel">{body}</CrispTrigger>
                  )}
                </li>
              )
            })}
          </ul>
          <div className="grid-2 support-more">
            <a className="card" href="/sugestoes"><b>Tem uma ideia?</b><span className="muted">Envie uma sugestão para as próximas atualizações.</span></a>
            <a className="card" href="/reclamacoes"><b>Algo deu errado?</b><span className="muted">Registre uma reclamação para a equipe analisar.</span></a>
          </div>
        </div>
      </section>
    </main>
  )
}
