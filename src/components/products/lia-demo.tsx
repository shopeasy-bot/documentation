"use client"

import { ArrowUpRight, BookOpen, ChevronRight, MessageCircle } from "lucide-react"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { LiaAvatar } from "@/components/site/lia-mark"

type Answer = { q: string; intro: string; steps: string[]; note?: string; article: { title: string; href: string }; shortcuts: string[] }

// Mesmos passos que a Lia dá na dashboard (dashboard/src/lib/assistant/demo.ts).
const ANSWERS: Answer[] = [
  {
    q: "Como crio um cupom de desconto?",
    intro: "Para criar um cupom:",
    steps: ["Abra Cupons no menu e clique em Novo cupom.", "Escolha o código e a porcentagem de desconto.", "Se quiser, limite os usos, o valor mínimo e os produtos válidos.", "Confira a prévia e salve."],
    note: "Pausar um cupom não apaga nada: ele só deixa de dar desconto.",
    article: { title: "Como funcionam os cupons", href: "/docs/cupons" },
    shortcuts: ["Cupons", "Novo cupom"],
  },
  {
    q: "Como recebo pagamentos por PIX?",
    intro: "As formas de pagamento ficam em Pagamentos:",
    steps: ["Escolha um gateway de PIX e clique em Conectar.", "Cole as credenciais pedidas.", "Ele já entra no checkout. Para trocar depois, use “Usar no PIX” em outro."],
    note: "O ShopEasy não fica com porcentagem das vendas; o gateway cobra a taxa dele.",
    article: { title: "Pagamentos e gateways", href: "/docs/pagamentos" },
    shortcuts: ["Pagamentos"],
  },
  {
    q: "Como faço um saque?",
    intro: "O saldo e os saques ficam na sua Carteira:",
    steps: ["Clique em Sacar e confira o valor e a chave PIX.", "Digite o código do seu app autenticador.", "O saque nasce Pendente e você acompanha pelo extrato."],
    note: "A chave PIX precisa ser do mesmo titular da carteira.",
    article: { title: "Sacar da ShopEasy Wallet", href: "/docs/wallet/saques" },
    shortcuts: ["Carteira"],
  },
]

/** Réplica do painel da Lia: o visitante escolhe uma pergunta e vê a resposta como ela aparece na dashboard. */
export function LiaDemo() {
  const [picked, setPicked] = useState<number | null>(null)
  const [thinking, setThinking] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const body = useRef<HTMLDivElement>(null)
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current) }, [])

  const ask = (i: number) => {
    if (timer.current) clearTimeout(timer.current)
    setPicked(i)
    body.current?.scrollTo({ top: 0 })
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setThinking(false); return }
    setThinking(true)
    timer.current = setTimeout(() => setThinking(false), 1100)
  }
  const answer = picked === null ? null : ANSWERS[picked]

  return (
    <div className="lia-panel" role="group" aria-label="Exemplo de conversa com a Lia">
      <div className="lia-panel-head">
        <LiaAvatar size={36} mood={thinking ? "thinking" : "still"} />
        <div><b>Lia</b><small>Assistente da ShopEasy</small></div>
        <span className="lp-tag">Exemplo</span>
      </div>

      <div className="lia-panel-body" ref={body} aria-live="polite">
        {answer === null ? (
          <div className="lia-hello">
            <LiaAvatar size={72} mood="idle" />
            <b>Oi! Eu sou a Lia.</b>
            <p>Tiro dúvidas sobre a loja, levo você até a tela certa e chamo a equipe quando precisar.</p>
          </div>
        ) : (
          <>
            <p className="lia-ask">{answer.q}</p>
            {thinking ? (
              <p className="lia-wait"><span className="typing" aria-hidden="true"><i /><i /><i /></span><span className="sr-only">A Lia está respondendo</span></p>
            ) : (
              <div className="lia-answer">
                <p>{answer.intro}</p>
                <ol>{answer.steps.map((s) => <li key={s}>{s}</li>)}</ol>
                {answer.note && <p>{answer.note}</p>}
                <Link className="lia-article" href={answer.article.href}>
                  <span><BookOpen aria-hidden="true" /></span>
                  <span><b>{answer.article.title}</b><small>Artigo da documentação</small></span>
                  <ChevronRight aria-hidden="true" />
                </Link>
                <p className="lia-chips"><span className="sr-only">Atalhos que ela mostra na dashboard: </span>{answer.shortcuts.map((s) => <span key={s}>{s}<ArrowUpRight aria-hidden="true" /></span>)}</p>
              </div>
            )}
          </>
        )}
      </div>

      <div className="lia-panel-foot">
        <p>{answer === null ? "Escolha uma pergunta" : "Pergunte outra coisa"}</p>
        {ANSWERS.map((a, i) => (
          <button key={a.q} type="button" onClick={() => ask(i)} aria-pressed={picked === i}>{a.q}<MessageCircle aria-hidden="true" /></button>
        ))}
      </div>
    </div>
  )
}
