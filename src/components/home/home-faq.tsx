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
    q: "Quais formas de pagamento meus clientes podem usar?",
    a: "PIX (manual, Carteira ShopEasy, Mercado Pago, Efí, PagSeguro, Asaas, MisticPay, PushinPay e Bravex Pay), cartão pela Stripe, cripto pela NOWPayments e Cryptomus e saldo da loja. Cada gateway pede um plano mínimo.",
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
    <section className="faq" aria-labelledby="faq-title">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
      <div className="wrap">
        <div className="faq-head">
          <h2 id="faq-title" className="h2">Perguntas frequentes</h2>
          <p className="lead">Não achou a resposta? <a className="link" href="/support">Fale com o suporte</a>.</p>
        </div>
        <div className="faq-list">
          {FAQS.map((f) => (
            <details key={f.q}>
              <summary>{f.q}<svg className="ic" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
