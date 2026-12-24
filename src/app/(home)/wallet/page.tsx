/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, BellRing, Clock, EyeOff, Fingerprint, KeyRound } from "lucide-react"
import { Reveal, RevealGroup, RevealItem } from "@/components/home/motion"
import { SectionHead } from "@/components/home/section-head"
import { DASHBOARD_URL, ProductClose, ProductFaq, type Faq } from "@/components/products/parts"
import { WalletDemo } from "@/components/products/wallet-demo"
import { pageMetadata } from "@/lib/seo"
import "@/styles/landing.css"
import "@/styles/products.css"

export const metadata: Metadata = pageMetadata({
  title: "ShopEasy Wallet, a carteira da sua loja",
  ogTitle: "Receba por PIX e saque para a sua conta",
  description: "Receba as vendas das suas lojas por PIX em um só saldo e saque para a sua conta, com verificação em duas etapas. A partir do plano Profissional.",
  path: "/wallet",
})

const WALLET_URL = `${DASHBOARD_URL}/dashboard/account/wallet`

// Regras conferidas em api/docs/WALLET-WITHDRAWALS.md, api/docs/TWO-FACTOR.md e api/src/lib/planFeatures.ts.
const FLOW = [
  { title: "O cliente paga por PIX", text: "O bot confirma o pagamento e entrega o produto." },
  { title: "A venda vira saldo", text: "Todas as suas lojas somam na mesma carteira." },
  { title: "Você pede o saque", text: "Pela dashboard ou com /carteira no Discord." },
  { title: "O PIX cai na sua conta", text: "O status muda sozinho quando a transferência é confirmada." },
]

const SETUP = [
  { title: "Faça o cadastro", text: "Informe CPF, nome e celular na dashboard e aceite os termos da carteira." },
  { title: "Ative o recebimento", text: "Escolha o processamento. A taxa aparece antes de você confirmar." },
  { title: "Conecte à loja", text: "Em Pagamentos, escolha Carteira e cole a sua chave. Repita em cada loja." },
]

const SAFETY = [
  { icon: Fingerprint, title: "Só para o titular", text: "A chave PIX precisa ser do mesmo CPF do cadastro. Conta de outra pessoa é recusada." },
  { icon: KeyRound, title: "Código a cada saque", text: "Todo saque pede um código novo do seu app autenticador, na dashboard e no Discord." },
  { icon: Clock, title: "24 horas de espera", text: "Depois de ativar a carteira ou a verificação, o saque libera em 24 horas. Protege quem teve a conta invadida." },
  { icon: EyeOff, title: "Dados escondidos", text: "CPF, nome e celular ficam cifrados e só aparecem parcialmente na tela." },
  { icon: BellRing, title: "Aviso no privado", text: "O bot manda uma mensagem quando um saque é pedido, concluído ou recusado." },
]

const FACTS = [
  { k: "Plano para receber", v: "Profissional", d: "Sacar e ver o histórico continuam livres em qualquer plano." },
  { k: "Porcentagem do ShopEasy", v: "0%", d: "O processamento cobra a taxa dele, mostrada antes de ativar." },
  { k: "Saque mínimo", v: "R$ 5,00", d: "Um saque por vez, para a sua chave PIX." },
]

const FAQS: Faq[] = [
  { q: "Preciso contratar um gateway?", a: "Não. A ShopEasy Wallet já vem com um processamento parceiro: você faz o cadastro, ativa e conecta à loja." },
  { q: "Qual plano eu preciso ter?", a: "O Profissional, o Completo ou o Enterprise para receber vendas pela carteira. Se o plano vencer, o saldo continua seu e você ainda pode sacar." },
  { q: "Posso sacar para a conta de outra pessoa?", a: "Não. O saque só vai para uma chave PIX do mesmo titular do cadastro." },
  { q: "Quanto tempo leva o saque?", a: "O pedido entra como Pendente e muda para Concluído quando a transferência é confirmada. O prazo depende do processamento." },
  { q: "É a mesma Carteira que aparece no bot?", a: "Sim. ShopEasy Wallet é a Carteira do ShopEasy: a do comando /carteira e a da dashboard são a mesma, com o mesmo saldo." },
  { q: "O ShopEasy é um banco?", a: "Não. O ShopEasy não é instituição financeira nem de pagamento. Quem recebe, guarda e transfere o dinheiro é uma instituição parceira, que você autoriza ao ativar." },
]

export default function WalletPage() {
  return (
    <main className="pd">
      <section className="page-hero">
        <div className="wrap pd-hero">
          <div>
            <h1 className="display">Vendeu no Discord.<br /> Caiu na carteira.</h1>
            <p className="lead">A ShopEasy Wallet junta as vendas por PIX das suas lojas em um saldo só. Quando quiser, você saca para a sua conta.</p>
            <div className="hero-actions">
              <a className="btn btn-ink btn-lg" href={WALLET_URL}>Abrir minha carteira<ArrowRight className="ic arr" aria-hidden="true" /></a>
              <Link className="btn btn-ghost btn-lg" href="/docs/wallet">Ver o passo a passo</Link>
            </div>
            <p className="pd-hero-note">A partir do plano Profissional, R$ 8,90 por mês.</p>
          </div>
          <WalletDemo />
        </div>
      </section>

      <section className="pd-section" aria-labelledby="caminho-title">
        <div className="wrap">
          <SectionHead id="caminho-title" title="Da venda ao seu banco." text="Sem conta em gateway e sem conferir comprovante um por um." />
          <RevealGroup as="ol" className="pd-flow">
            {FLOW.map((s, i) => <RevealItem as="li" key={s.title}><span className="num">{i + 1}</span><b>{s.title}</b><p>{s.text}</p></RevealItem>)}
          </RevealGroup>
        </div>
      </section>

      <section className="pd-section" aria-labelledby="ativar-title">
        <div className="wrap">
          <SectionHead id="ativar-title" title="Ative em três passos." text="O cadastro é feito uma vez, na dashboard. Depois você acompanha tudo por lá ou pelo Discord." />
          <div className="pd-split">
            <Reveal className="pd-shot">
              <img src="/images/wallet/visao-geral.png" alt="Carteira do ShopEasy na dashboard, com saldo disponível, último saque e situação da carteira" width="1366" height="820" loading="lazy" />
            </Reveal>
            <RevealGroup as="ol" className="pd-list is-steps">
              {SETUP.map((s) => <RevealItem as="li" key={s.title}><div><b>{s.title}</b><p>{s.text}</p></div></RevealItem>)}
            </RevealGroup>
          </div>
        </div>
      </section>

      <section className="pd-section" id="seguranca" aria-labelledby="seguranca-title">
        <div className="wrap">
          <SectionHead id="seguranca-title" title={<>Entrar na sua conta<br /> não basta para sacar.</>} text="Cada saque passa por várias conferências antes de sair da carteira." />
          <RevealGroup as="ul" className="pd-safe">
            {SAFETY.map(({ icon: I, title, text }) => <RevealItem as="li" key={title}><I className="ic" aria-hidden="true" strokeWidth={1.8} /><b>{title}</b><p>{text}</p></RevealItem>)}
          </RevealGroup>
        </div>
      </section>

      <section className="pd-section" aria-label="Plano, taxa e saque mínimo">
        <div className="wrap">
          <Reveal>
            <dl className="pd-facts">
              {FACTS.map((f) => <div key={f.k}><dt>{f.k}</dt><dd className="num">{f.v}</dd><dd>{f.d}</dd></div>)}
            </dl>
          </Reveal>
        </div>
      </section>

      <ProductFaq title="Perguntas sobre a carteira" text="Problema com um saque? Abra um chamado e a equipe confere." faqs={FAQS} />
      <ProductClose mark={<span className="lp-close-mark" aria-hidden="true"><svg><use href="#logo" /></svg></span>} title={<>Sua próxima venda<br /> pode cair aqui.</>} text="Faça o cadastro, ative e conecte a carteira à sua loja.">
        <a className="btn btn-ink btn-lg" href={WALLET_URL}>Abrir minha carteira<ArrowRight className="ic arr" aria-hidden="true" /></a>
        <Link className="btn btn-ghost btn-lg" href="/plans">Conhecer os planos</Link>
      </ProductClose>
    </main>
  )
}
