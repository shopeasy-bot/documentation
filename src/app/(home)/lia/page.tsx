/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Headset, Keyboard, MapPin, MessagesSquare } from "lucide-react"
import { Reveal, RevealGroup, RevealItem } from "@/components/home/motion"
import { SectionHead } from "@/components/home/section-head"
import { LiaDemo } from "@/components/products/lia-demo"
import { DASHBOARD_URL, ProductClose, ProductFaq, type Faq } from "@/components/products/parts"
import { LiaAvatar, LiaGlyph } from "@/components/site/lia-mark"
import { pageMetadata } from "@/lib/seo"
import "@/styles/landing.css"
import "@/styles/products.css"

export const metadata: Metadata = pageMetadata({
  title: "Lia, a assistente da dashboard",
  ogTitle: "Pergunte para a Lia",
  description: "A Lia é a assistente da dashboard do ShopEasy: explica como fazer, abre a tela certa e chama a equipe quando precisa. Disponível em todos os planos.",
  path: "/lia",
})

const HELPS = [
  { icon: MapPin, title: "Sabe em que tela você está", text: "Em Cupons, ela já sugere perguntas sobre cupons. Em Pagamentos, sobre gateways e PIX." },
  { icon: MessagesSquare, title: "Responde com o caminho", text: "Passos curtos, o artigo da documentação e botões que abrem a tela citada na resposta." },
  { icon: Headset, title: "Chama uma pessoa", text: "Toque em Falar com atendente e a equipe do ShopEasy continua na mesma conversa." },
  { icon: Keyboard, title: "Fica a um atalho", text: "Ctrl + I no computador ou o rosto dela no topo, no celular. A conversa segue com você entre as telas." },
]

// Modelos de dashboard/src/lib/routines.ts (ROUTINE_TEMPLATES).
const ROUTINES = [
  { when: "Todo dia, 21:00", name: "Resumo diário de vendas", text: "Quanto entrou, o que mais vendeu e a diferença para ontem." },
  { when: "Todo dia, 09:00", name: "Pendências do dia", text: "Entregas atrasadas e PIX esperando aprovação. Sem pendência, não envia." },
  { when: "Toda segunda, 09:00", name: "Checkup da semana", text: "Vendas, pendências, estoque e produtos parados em uma leitura." },
  { when: "Todo dia 1, 09:00", name: "Fechamento do mês", text: "Faturamento, campeões de venda e reembolsos do mês anterior." },
]

// Cotas de dashboard/src/lib/lia-credits.ts (LIA_PLANS).
const CREDITS = [
  { plan: "Básico", label: "20 mil", tokens: 20 },
  { plan: "Essencial", label: "50 mil", tokens: 50 },
  { plan: "Profissional", label: "100 mil", tokens: 100 },
  { plan: "Completo", label: "200 mil", tokens: 200 },
  { plan: "Enterprise", label: "1 milhão", tokens: 1000 },
]

const FAQS: Faq[] = [
  { q: "Preciso pagar para usar a Lia?", a: "Não. Ela está na dashboard em todos os planos, inclusive no Básico, que é grátis." },
  { q: "A Lia responde os meus clientes?", a: "Não. Ela ajuda quem cuida da loja. Quem atende os clientes no Discord é a IA de atendimento, que vem no plano Completo." },
  { q: "Ela muda alguma coisa na loja sozinha?", a: "Não. Ela explica e leva você até a tela; criar, editar e salvar continua com você." },
  { q: "A Lia pode errar?", a: "Pode, como toda IA. Confira antes de mudar algo importante e, na dúvida, use Falar com atendente." },
  { q: "Onde eu encontro a Lia?", a: "No botão verde no topo da dashboard, em dash.shopeasy.site. No celular, é o rosto dela na barra de cima." },
]

export default function LiaPage() {
  return (
    <main className="pd">
      <section className="page-hero">
        <div className="wrap pd-hero">
          <div>
            <h1 className="display">Travou?<br /> Pergunte para a Lia.</h1>
            <p className="lead">Ela mora na dashboard, explica o passo a passo e abre a tela certa. Está em todos os planos, inclusive no grátis.</p>
            <div className="hero-actions">
              <a className="btn btn-ink btn-lg" href={DASHBOARD_URL}><LiaGlyph className="ic" />Conversar com a Lia</a>
              <Link className="btn btn-ghost btn-lg" href="/docs/lia">Ver a documentação</Link>
            </div>
          </div>
          <LiaDemo />
        </div>
      </section>

      <section className="pd-section" aria-labelledby="ajuda-title">
        <div className="wrap">
          <SectionHead id="ajuda-title" title="Ajuda sem sair do que você está fazendo." text="A conversa abre ao lado da tela. Você lê o passo e já faz, sem procurar em outra aba." />
          <div className="pd-split">
            <Reveal className="pd-shot">
              <img src="/images/lia/conversa.png" alt="Lia aberta ao lado da tela de Cupons da dashboard, com o passo a passo e atalhos para as telas" width="1366" height="820" loading="lazy" />
            </Reveal>
            <RevealGroup as="ul" className="pd-list">
              {HELPS.map(({ icon: I, title, text }) => (
                <RevealItem as="li" key={title}><I className="ic" aria-hidden="true" strokeWidth={1.8} /><div><b>{title}</b><p>{text}</p></div></RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </section>

      <section className="pd-section" aria-labelledby="duas-title">
        <div className="wrap">
          <SectionHead id="duas-title" title={<>Duas IAs,<br /> dois trabalhos.</>} text="A Lia cuida de quem vende. A IA de atendimento cuida de quem compra." />
          <Reveal className="pd-duo">
            <article>
              <header><LiaAvatar size={44} /><div><h3>Lia</h3><p>Fala com você e sua equipe</p></div></header>
              <dl>
                <div><dt>Onde</dt><dd>Na dashboard, no computador e no celular</dd></div>
                <div><dt>Para quê</dt><dd>Configurar a loja e tirar dúvidas do ShopEasy</dd></div>
                <div><dt>Plano</dt><dd>Todos, inclusive o grátis</dd></div>
              </dl>
            </article>
            <article>
              <header><span className="pd-duo-mark" aria-hidden="true"><svg><use href="#logo" /></svg></span><div><h3>IA de atendimento</h3><p>Fala com os seus clientes</p></div></header>
              <dl>
                <div><dt>Onde</dt><dd>No Discord, em canais e tickets da loja</dd></div>
                <div><dt>Para quê</dt><dd>Responder sobre produtos, estoque e pagamento</dd></div>
                <div><dt>Plano</dt><dd>Completo, com bot exclusivo. <Link className="lp-more" href="/#ia">Ver como funciona</Link></dd></div>
              </dl>
            </article>
          </Reveal>
        </div>
      </section>

      <section className="pd-section" aria-labelledby="rotinas-title">
        <div className="wrap">
          <SectionHead id="rotinas-title" title={<>O relatório chega<br /> antes da pergunta. <span className="lp-tag soon">Em breve</span></>} text="Com as Rotinas, a Lia avisa na dashboard e no seu privado, no horário que você escolher." />
          <RevealGroup as="ol" className="pd-routines">
            {ROUTINES.map((r) => (
              <RevealItem as="li" key={r.name}><time className="num">{r.when}</time><b>{r.name}</b><p>{r.text}</p></RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="pd-section" aria-labelledby="creditos-title">
        <div className="wrap pd-credits">
          <Reveal>
            <h2 id="creditos-title" className="lp-h2">Créditos toda semana. <span className="lp-tag soon">Em breve</span></h2>
            <p className="lp-sub">Cada loja terá uma cota de tokens, dividida pela equipe e renovada toda segunda-feira. Falar com atendente não gasta nada.</p>
            <h3>Ela só aprende se você deixar</h3>
            <p className="lp-sub">A Lia vai perguntar antes de anotar qualquer coisa sobre você ou a loja. Você vê cada anotação, apaga quando quiser e muda de ideia a qualquer momento. Senha, documento e chave nunca entram.</p>
          </Reveal>
          <Reveal>
            <table className="pd-quota">
              <caption>Tokens por semana em cada plano</caption>
              <tbody>
                {CREDITS.map((c) => (
                  <tr key={c.plan}><th scope="row">{c.plan}</th><td aria-hidden="true"><i style={{ width: `${c.tokens / 10}%` }} /></td><td className="num">{c.label}</td></tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      <ProductFaq title="Perguntas sobre a Lia" text="Ficou outra dúvida? A equipe responde no suporte." faqs={FAQS} />
      <ProductClose mark={<LiaAvatar size={88} mood="idle" className="pd-close-lia" />} title="Ela já está esperando." text="Entre com o Discord e toque no botão verde no topo da dashboard.">
        <a className="btn btn-ink btn-lg" href={DASHBOARD_URL}>Abrir a dashboard<ArrowRight className="ic arr" aria-hidden="true" /></a>
        <Link className="btn btn-ghost btn-lg" href="/wallet">Conhecer a ShopEasy Wallet</Link>
      </ProductClose>
    </main>
  )
}
