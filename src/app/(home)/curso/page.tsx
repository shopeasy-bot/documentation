import Link from "next/link";
import type { Metadata } from "next";
import { CourseAccessProvider, CourseCtaLink } from "./CourseCheckout";
import { Icon, type IconName } from "@/components/site/icon";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Curso de Vendas no Discord - ShopEasy",
  description:
    "Curso completo de vendas no Discord: 5 módulos, 20 aulas em vídeo e encontros ao vivo mensais. Garanta por R$ 10,90 na pré-venda — R$ 20,90 a partir do lançamento em 1º de outubro.",
  openGraph: {
    title: "Curso de Vendas no Discord - ShopEasy",
    description:
      "Curso completo de vendas no Discord: 5 módulos, 20 aulas em vídeo e encontros ao vivo mensais. Garanta por R$ 10,90 na pré-venda — R$ 20,90 a partir do lançamento em 1º de outubro.",
    url: `${process.env.NEXT_PUBLIC_SITE_URL}/curso`,
  },
  twitter: {
    title: "Curso de Vendas no Discord - ShopEasy",
    description:
      "Curso completo de vendas no Discord: 5 módulos, 20 aulas em vídeo e encontros ao vivo mensais. Garanta por R$ 10,90 na pré-venda — R$ 20,90 a partir do lançamento em 1º de outubro.",
  },
};

const LAUNCH_DATE = new Date(2026, 9, 1); // 1º de outubro de 2026
const LAUNCH_LABEL = "1º de outubro";

const audience: { icon: IconName; title: string; description: string }[] = [
  { icon: "rocket", title: "Quem nunca vendeu no Discord", description: "Comece do zero, sem enrolação, seguindo um passo a passo testado." },
  { icon: "package", title: "Quem já vende mas quer estruturar", description: "Organize processos, automatize o que hoje é manual e pare de perder vendas." },
  { icon: "users", title: "Quem quer escalar a operação", description: "Monte uma operação maior, com equipe e múltiplos produtos ou servidores." },
];

const outcomes: { icon: IconName; title: string; description: string }[] = [
  { icon: "store", title: "Estruture sua loja do zero", description: "Monte o servidor, o catálogo e o fluxo de vendas do jeito certo desde o início." },
  { icon: "send", title: "Tráfego e divulgação", description: "Estratégias para atrair clientes até o seu servidor de forma constante." },
  { icon: "coins", title: "Precificação e gestão", description: "Como precificar sem perder margem e organizar as finanças da operação." },
  { icon: "zap", title: "Automação de vendas", description: "Configure automações para atender e vender enquanto você dorme." },
  { icon: "star", title: "Fidelização de clientes", description: "Métodos para transformar comprador único em cliente recorrente." },
  { icon: "play", title: "Aulas ao vivo", description: "Tira-dúvidas e conteúdos exclusivos direto com quem já vende no Discord." },
];

const curriculum = [
  {
    number: "01",
    title: "Fundamentos da loja no Discord",
    lessons: [
      { title: "Como estruturar um servidor de vendas do zero", duration: "12 min" },
      { title: "Categorias, canais e cargos que convertem", duration: "9 min" },
      { title: "Configurando o bot de vendas passo a passo", duration: "15 min" },
      { title: "Formas de pagamento: PIX, cartão e carteira", duration: "10 min" },
    ],
  },
  {
    number: "02",
    title: "Produto e catálogo",
    lessons: [
      { title: "Como criar produtos que vendem", duration: "8 min" },
      { title: "Precificação sem perder margem", duration: "11 min" },
      { title: "Estoque, entregas automáticas e garantias", duration: "10 min" },
    ],
  },
  {
    number: "03",
    title: "Tráfego e divulgação",
    lessons: [
      { title: "De onde vêm os primeiros clientes", duration: "13 min" },
      { title: "Parcerias e indicações dentro do Discord", duration: "9 min" },
      { title: "Anúncios e divulgação fora da plataforma", duration: "14 min" },
      { title: "Construindo autoridade e prova social", duration: "10 min" },
    ],
  },
  {
    number: "04",
    title: "Automação e atendimento",
    lessons: [
      { title: "Automatizando o atendimento com o bot", duration: "12 min" },
      { title: "Funis automáticos de venda e recompra", duration: "11 min" },
      { title: "Cupons, promoções e gatilhos automáticos", duration: "8 min" },
    ],
  },
  {
    number: "05",
    title: "Escala e gestão",
    lessons: [
      { title: "Organizando finanças e métricas da loja", duration: "10 min" },
      { title: "Montando uma equipe e delegando atendimento", duration: "9 min" },
      { title: "Expandindo para múltiplos servidores/produtos", duration: "12 min" },
    ],
  },
];

const howItWorks = [
  {
    number: "01",
    title: "Garanta seu acesso",
    description: "Escolha PIX ou cartão e confirme sua compra pelo preço atual, direto no site.",
  },
  {
    number: "02",
    title: "Assista no seu ritmo",
    description: "Os 5 módulos ficam liberados para você assistir quando quiser.",
  },
  {
    number: "03",
    title: "Participe ao vivo",
    description: "Entre nos encontros mensais ao vivo e tire dúvidas em tempo real.",
  },
];

function CoursePlayer() {
  const playlist = [
    { title: "Como estruturar um servidor de vendas do zero", duration: "12 min", state: "done" as const },
    { title: "Categorias, canais e cargos que convertem", duration: "9 min", state: "playing" as const },
    { title: "Configurando o bot de vendas passo a passo", duration: "15 min", state: "locked" as const },
  ];
  return (
    <div className="player" aria-hidden="true">
      <div className="player-screen">
        <span className="player-tag">Módulo 01</span>
        <span className="player-play"><Icon name="play" /></span>
        <span className="player-bar"><span /></span>
      </div>
      <div className="player-body">
        <b>Categorias, canais e cargos que convertem</b>
        <span className="muted">Módulo 01, aula 02 de 04</span>
        <ul>
          {playlist.map((item) => (
            <li key={item.title} className={`pl-${item.state}`}>
              <span className="pl-ic"><Icon name={item.state === "done" ? "check" : item.state === "playing" ? "play" : "lock"} /></span>
              <span className="pl-title">{item.title}</span>
              <span className="pl-dur">{item.duration}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function CursoPage() {
  const now = new Date();
  const isPreLaunch = now < LAUNCH_DATE;
  const daysLeft = Math.max(0, Math.ceil((LAUNCH_DATE.getTime() - now.getTime()) / 86_400_000));
  const currentPrice = isPreLaunch ? "R$ 10,90" : "R$ 20,90";
  const otherPrice = isPreLaunch ? "R$ 20,90" : "R$ 10,90";

  const heroStats: { icon: IconName; label: string }[] = [
    { icon: "file", label: "5 módulos" },
    { icon: "play", label: "20 aulas em vídeo" },
    { icon: "clock", label: "+3h de conteúdo" },
    { icon: "calendar", label: "Aulas ao vivo mensais" },
  ];

  const faqs = [
    {
      question: "Quando o curso é lançado?",
      answer: `O curso é lançado no dia ${LAUNCH_LABEL}. Você já pode garantir seu acesso agora pelo preço de pré-venda, e passa a assistir assim que o conteúdo estiver disponível.`,
    },
    {
      question: "Por que comprar antes custa menos?",
      answer: `Comprando antes do lançamento (${LAUNCH_LABEL}) você garante o acesso por R$ 10,90. A partir do lançamento, o preço passa a ser R$ 20,90. Em ambos os casos é pagamento único, sem mensalidade.`,
    },
    {
      question: "Por quanto tempo tenho acesso ao curso?",
      answer:
        "O acesso é vitalício — você paga uma vez e o conteúdo é seu, incluindo atualizações futuras e os encontros ao vivo mensais.",
    },
    {
      question: "Preciso já ter uma loja no Discord?",
      answer:
        "Não. Os módulos 01 e 02 partem do zero, e os módulos 03 a 05 servem para quem já vende e quer estruturar melhor a operação.",
    },
    {
      question: "As aulas ao vivo são obrigatórias?",
      answer:
        "Não. Todos os encontros ao vivo ficam gravados e disponíveis na plataforma para assistir depois, no seu tempo.",
    },
    {
      question: "Como recebo o acesso depois de comprar?",
      answer: `No cartão, o acesso é liberado assim que o pagamento é aprovado. No PIX, assim que a confirmação cai (geralmente poucos segundos). Se a compra for feita antes do lançamento, o conteúdo fica disponível a partir do dia ${LAUNCH_LABEL}.`,
    },
  ];

  return (
    <CourseAccessProvider>
      <main>
        <section className="page-hero">
          <div className="wrap course-hero">
            <div>
              <p className="kicker exclusive-kicker"><Icon name="calendar" />
                {isPreLaunch
                  ? daysLeft > 0
                    ? `Lançamento em ${LAUNCH_LABEL}, faltam ${daysLeft} dias`
                    : `Lançamento hoje, ${LAUNCH_LABEL}`
                  : "Disponível agora"}
              </p>
              <h1 className="display">Curso completo de vendas no Discord.</h1>
              <p className="lead">5 módulos, 20 aulas em vídeo e encontros ao vivo mensais para você estruturar sua loja no Discord do zero ou escalar o que já está rodando. Acesso único, sem mensalidade.</p>
              <ul className="hero-points">
                {heroStats.map((s) => <li key={s.label}><Icon name={s.icon} />{s.label}</li>)}
              </ul>
              <div className="hero-actions">
                <CourseCtaLink className="btn btn-ink btn-lg" label="Adquirir agora" />
                <span className="muted-ink">{isPreLaunch ? `${currentPrice} até ${LAUNCH_LABEL}, depois ${otherPrice}` : "Pagamento único, acesso vitalício"}</span>
              </div>
            </div>
            <CoursePlayer />
          </div>
        </section>

        <section className="page">
          <div className="wrap">
            <h2 className="section-title">Não importa o ponto de partida</h2>
            <ul className="feature-grid">
              {audience.map((a) => (
                <li key={a.title}><span className="itile"><Icon name={a.icon} /></span><b>{a.title}</b><p className="muted">{a.description}</p></li>
              ))}
            </ul>
          </div>
        </section>

        <section className="page">
          <div className="wrap">
            <h2 className="section-title">Métodos práticos, do primeiro cliente à escala</h2>
            <ul className="feature-grid">
              {outcomes.map((o) => (
                <li key={o.title}><span className="itile"><Icon name={o.icon} /></span><b>{o.title}</b><p className="muted">{o.description}</p></li>
              ))}
            </ul>
            <p className="notice ok course-bonus"><b>Bônus: encontro ao vivo todo mês.</b> Além dos 5 módulos, você participa de um encontro ao vivo mensal para tirar dúvidas e ver casos reais sendo resolvidos. Fica gravado para quem não puder ir ao vivo.</p>
          </div>
        </section>

        <section className="page">
          <div className="wrap split">
            <div>
              <h2 className="section-title">5 módulos, aula por aula</h2>
              <div className="faq-list modules">
                {curriculum.map((mod) => (
                  <details key={mod.number}>
                    <summary><span className="mod-n cond num">{mod.number}</span><span className="mod-t">{mod.title}<small>{mod.lessons.length} aulas</small></span><Icon name="chevron-down" /></summary>
                    <ul className="lessons">
                      {mod.lessons.map((l) => <li key={l.title}><Icon name="play" /><span>{l.title}</span><span className="muted">{l.duration}</span></li>)}
                    </ul>
                  </details>
                ))}
              </div>
            </div>
            <div className="aside">
              <article className="slip course-slip">
                <div className="receipt-head"><strong>Acesso ao curso</strong><span>{isPreLaunch ? "Pré-venda" : "Lançamento"}</span></div>
                <p className="slip-plus">Pagamento único. Sem mensalidade, sem taxa recorrente.</p>
                <ul className="slip-items">
                  {[
                    "5 módulos e 20 aulas liberados no lançamento",
                    "Tutoriais em vídeo passo a passo, +3h de conteúdo",
                    "Métodos de vendas no Discord testados e validados",
                    "Acesso vitalício, sem mensalidade",
                    "Atualizações futuras do curso inclusas",
                    "Encontros ao vivo mensais inclusos",
                  ].map((item) => <li key={item}><Icon name="check" />{item}</li>)}
                </ul>
                <div className="receipt-total">
                  <span>{isPreLaunch && <><small>Depois</small><s>{otherPrice}</s></>}</span>
                  <span style={{ textAlign: "right" }}><small>Total</small><span className="cond num">{currentPrice}</span></span>
                </div>
                {isPreLaunch && <p className="receipt-foot">Válido até {LAUNCH_LABEL}. A partir do lançamento, o preço vai para {otherPrice}.</p>}
              </article>
              <CourseCtaLink className="btn btn-ink btn-lg full" label="Adquirir agora" />
            </div>
          </div>
        </section>

        <section className="page">
          <div className="wrap">
            <h2 className="section-title">Comece a aprender em minutos</h2>
            <ol className="steps-row">
              {howItWorks.map((s, i) => <li key={s.number}><span className="cond num">{i + 1}</span><b>{s.title}</b><p className="muted">{s.description}</p></li>)}
            </ol>
          </div>
        </section>

        <section className="faq" aria-labelledby="faq-title">
          <div className="wrap">
            <div className="faq-head">
              <h2 id="faq-title" className="h2">Perguntas frequentes</h2>
              <p className="lead">Outra dúvida? <Link className="link" href="/support">Fale com o suporte</Link>.</p>
            </div>
            <div className="faq-list">
              {faqs.map((f) => (
                <details key={f.question}><summary>{f.question}<Icon name="chevron-down" /></summary><p>{f.answer}</p></details>
              ))}
            </div>
          </div>
        </section>

        <section className="close">
          <div className="wrap">
            <h2 className="display">Pronto pra vender mais no Discord?</h2>
            <div className="close-side">
              <p>{isPreLaunch ? `Garanta seu acesso por ${currentPrice} antes do lançamento, direto no site.` : "Garanta seu acesso ao curso direto no site."}</p>
              <div className="hero-actions"><CourseCtaLink className="btn btn-ink btn-lg" label="Adquirir agora" /></div>
            </div>
          </div>
        </section>
      </main>
    </CourseAccessProvider>
  );
}
