import { ArrowRight, Plus } from "lucide-react"
import { JsonLd } from "@/components/json-ld"

const FAQS = [
  {
    q: "Como começo a vender com o ShopEasy?",
    a: "Clique em Iniciar sua loja agora e adicione o bot ao seu servidor. Depois escolha como receber com /pagamento configurar e crie o primeiro produto com /produto criar. O plano Básico é grátis.",
  },
  {
    q: "O ShopEasy fica com uma parte das vendas?",
    a: "Não cobramos porcentagem sobre as suas vendas. O gateway que você escolher cobra a taxa dele, como cobraria em qualquer loja.",
  },
  {
    q: "A IA pode responder algo errado para o cliente?",
    a: "Ela responde com base nos seus produtos, no estoque e no que você ensinou sobre a loja. Quando a pergunta foge disso, ela não inventa: chama a equipe no próprio ticket, mencionando o cargo que você escolher.",
  },
  {
    q: "Preciso saber programar?",
    a: "Não. Tudo é feito com comandos e painéis dentro do Discord, ou pela dashboard no navegador.",
  },
  {
    q: "Posso ter um bot com o nome da minha loja?",
    a: "Sim. No plano Completo a loja roda num bot exclusivo, com nome, avatar e status seus, e ganha o atendimento com IA.",
  },
]

/** Perguntas frequentes da home, sem JavaScript (details/summary) e com dados estruturados. */
export function HomeFaq() {
  return (
    <section className="lp-faq" aria-labelledby="faq-title">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
      <div className="wrap">
        <div className="lp-faq-head">
          <h2 id="faq-title" className="lp-h2">Perguntas frequentes</h2>
          <p className="lp-sub">Não achou a resposta? A equipe responde no suporte.</p>
          <a className="btn btn-ghost" href="/support">Falar com o suporte<ArrowRight className="ic arr" aria-hidden="true" /></a>
        </div>
        <div className="lp-faq-list">
          {FAQS.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary><span className="num">{String(i + 1).padStart(2, "0")}</span>{f.q}<Plus className="ic" aria-hidden="true" /></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
