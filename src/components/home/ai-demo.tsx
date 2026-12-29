"use client"

import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react"
import { RotateCcw, ShoppingCart, Sparkles } from "lucide-react"
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react"

/**
 * A conversa da seção de IA acontecendo na tela: a cliente pergunta, o bot "digita", confere a loja e responde.
 * O painel ao lado marca cada item no mesmo ritmo. Roda uma vez quando aparece; o botão do topo repete.
 * Sem JavaScript ou com movimento reduzido, tudo aparece pronto (é o que o servidor já manda).
 */

// Em que momento (ms) cada etapa entra. A ordem dos índices é a ordem da conversa.
const TIMELINE = [400, 1300, 1900, 2500, 3100, 4600, 5300, 5900, 6500, 7100, 8000]
const FINAL = TIMELINE.length

const Bot = () => (
  <div className="dc-avatar"><svg style={{ color: "var(--mint)" }}><use href="#logo" /></svg></div>
)

function Msg({ children }: { children: ReactNode }) {
  return (
    <motion.div className="dc-msg" layout="position" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}>
      {children}
    </motion.div>
  )
}

function Typing({ who }: { who: string }) {
  return (
    <motion.div className="dc-msg dc-typing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.1 } }}>
      <div></div>
      <div className="dc-small"><span className="typing" aria-hidden="true"><i></i><i></i><i></i></span> <b>{who}</b> está digitando…</div>
    </motion.div>
  )
}

export function AiDemo() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "0px 0px -25% 0px" })
  const reduce = useReducedMotion()
  const [step, setStep] = useState(FINAL)
  const [run, setRun] = useState(0)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])

  const play = useCallback(() => {
    timers.current.forEach(clearTimeout)
    setStep(0)
    timers.current = TIMELINE.map((t, i) => setTimeout(() => setStep(i + 1), t))
  }, [])

  // Antes de aparecer na tela, a conversa fica vazia; ao aparecer, começa.
  useEffect(() => {
    if (reduce) return
    if (!inView && run === 0) setStep(0)
    if (inView && run === 0) { setRun(1); play() }
  }, [inView, reduce, run, play])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const at = (n: number) => step >= n
  const trace = (n: number, done: string) => (at(n) ? done : at(n - 1) ? "check" : "wait")

  return (
    <div ref={ref} className="lp-ai-live">
      <div className="window ai-chat">
        <div className="window-bar">
          <span className="hash">#</span>ticket-0193<span className="topic">Atendimento da Pixel Store</span>
          {!reduce ? (
            <button type="button" className="lp-ai-replay" onClick={play} aria-label="Ver a conversa de novo"><RotateCcw aria-hidden="true" /></button>
          ) : null}
        </div>
        <div className="window-body dc" aria-live="off">
          <AnimatePresence initial={false}>
            {at(1) && (
              <Msg key="m1">
                <div className="dc-avatar person">M</div>
                <div><div className="dc-head"><span className="dc-name">marina</span><span className="dc-time">Hoje às 23:47</span></div>
                <p className="dc-body">oi, ainda tem o pacote de texturas? aceita cartão?</p></div>
              </Msg>
            )}
            {at(2) && !at(5) && <Typing key="t1" who="Pixel Store" />}
            {at(5) && (
              <Msg key="m2">
                <Bot />
                <div><div className="dc-head"><span className="dc-name">Pixel Store</span><span className="dc-app">✓ APP</span><span className="dc-time">Hoje às 23:47</span></div>
                <p className="dc-body">Oi, Marina! Tem sim: restam <b>14 unidades</b> do Pacote de texturas Pro, por <b>R$ 34,90</b>. Dá para pagar com PIX ou cartão. Já deixei o botão aqui embaixo, ou se preferir ele também está no canal <span className="dc-channel">#loja</span>.</p>
                <motion.div className="dc-row lp-ai-btns" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.35 }}>
                  <span className="dc-btn green"><ShoppingCart aria-hidden="true" />Comprar · R$ 34,90</span>
                  <span className="dc-btn">Ver detalhes</span>
                </motion.div>
                <p className="lp-ai-gen"><Sparkles aria-hidden="true" />Botões criados pela IA para esta conversa</p></div>
              </Msg>
            )}
            {at(6) && (
              <Msg key="m3">
                <div className="dc-avatar person">M</div>
                <div><div className="dc-head"><span className="dc-name">marina</span><span className="dc-time">Hoje às 23:48</span></div>
                <p className="dc-body">e se a textura não funcionar na minha versão, vcs trocam?</p></div>
              </Msg>
            )}
            {at(7) && !at(10) && <Typing key="t2" who="Pixel Store" />}
            {at(10) && (
              <Msg key="m4">
                <Bot />
                <div><div className="dc-head"><span className="dc-name">Pixel Store</span><span className="dc-app">✓ APP</span><span className="dc-time">Hoje às 23:48</span></div>
                <p className="dc-body">Não tenho essa informação e não quero te passar algo errado. Chamei a <span className="dc-mention">@Equipe</span>, que responde aqui mesmo neste ticket.</p></div>
              </Msg>
            )}
            {at(11) && <Typing key="t3" who="rafa (Equipe)" />}
          </AnimatePresence>
        </div>
      </div>

      <aside className="ai-trace" aria-label="O que a IA consultou antes de responder">
        <p className="ai-trace-title">Antes de responder, ela conferiu</p>
        <ol>
          <li className={trace(3, "ok")}><span>Produto</span><b>Pacote de texturas Pro</b><small>14 em estoque · R$ 34,90</small></li>
          <li className={trace(4, "ok")}><span>Pagamento</span><b>PIX e cartão ativos</b><small>nas configurações da loja</small></li>
          <li className={trace(8, "miss")}><span>Trocas</span><b>Nada cadastrado sobre isso</b><small>então não respondeu por conta própria</small></li>
          <li className={trace(9, "hand")}><span>Equipe</span><b>Marcou @Equipe no ticket</b><small>o cargo que você escolheu</small></li>
        </ol>
      </aside>
    </div>
  )
}
