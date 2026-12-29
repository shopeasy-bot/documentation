import Link from "next/link";
import type { Metadata } from "next";
import { Icon, type IconName } from "@/components/site/icon";
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({ title: "Bot exclusivo", ogTitle: "Um bot com o nome da sua loja", description: "No plano Completo a sua loja roda num bot só seu, com nome, avatar e status personalizados e atendimento com IA. Sem porcentagem sobre as vendas.", path: "/bot-exclusivo", noindex: true })

const features: { icon: IconName; title: string; description: string }[] = [
  { icon: "star", title: "Foto personalizada", description: "O avatar do bot com a identidade visual da sua marca." },
  { icon: "store", title: "Nome da sua loja", description: "O bot aparece no servidor com o nome que você escolher." },
  { icon: "sparkles", title: "Banner próprio", description: "Um banner no perfil do bot com a cara do seu negócio." },
  { icon: "zap", title: "Status customizado", description: "A atividade que aparece no bot, como \"Gerenciando vendas\"." },
  { icon: "file", title: "Descrição personalizada", description: "Uma bio só sua no perfil do bot." },
  { icon: "lock", title: "Só do seu servidor", description: "O bot não é compartilhado com outras lojas." },
];

function BotProfile() {
  return (
    <div className="dc bot-profile" aria-label="Exemplo de perfil de bot exclusivo no Discord">
      <div className="bp-banner" />
      <div className="bp-body">
        <div className="bp-avatar"><Icon name="store" /><span className="bp-online" /></div>
        <div className="dc-head"><span className="dc-name bp-name">SuaLoja</span><span className="dc-app">✓ APP</span></div>
        <p className="dc-small">@sualoja</p>
        <p className="bp-status"><span className="bp-dot" />Gerenciando vendas</p>
        <div className="sep" />
        <p className="dc-small bp-bio">Bot oficial da SuaLoja. Compre pelo botão Comprar e receba o produto na DM.</p>
      </div>
    </div>
  );
}

export default function BotExclusivoPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="wrap exclusive-hero">
          <div>
            <p className="kicker exclusive-kicker"><Icon name="lock" />Só no plano Completo</p>
            <h1 className="display">Um bot com o nome da sua loja.</h1>
            <p className="lead">Foto, nome, banner, status e descrição configurados para a sua marca. É nele que roda o atendimento com IA do plano Completo.</p>
            <div className="hero-actions">
              <Link className="btn btn-ink btn-lg" href="/adquirir?plan=completo">Assinar o Completo</Link>
              <Link className="link" href="/plans">Comparar os planos</Link>
            </div>
          </div>
          <BotProfile />
        </div>
      </section>

      <section className="page">
        <div className="wrap">
          <h2 className="section-title">O que você personaliza</h2>
          <ul className="feature-grid">
            {features.map((f) => (
              <li key={f.title}>
                <span className="itile"><Icon name={f.icon} /></span>
                <b>{f.title}</b>
                <p className="muted">{f.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
