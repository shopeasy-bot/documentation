"use client"

import { ArrowDownToLine, ArrowUpRight, Eye, EyeOff, RotateCcw, Wallet } from "lucide-react"
import { useEffect, useRef, useState } from "react"

type Step = "idle" | "pending" | "done"

/** Réplica do cartão da carteira na dashboard, com o caminho de um saque: pedido → pendente → concluído. */
export function WalletDemo() {
  const [hidden, setHidden] = useState(false)
  const [step, setStep] = useState<Step>("idle")
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current) }, [])

  const withdraw = () => {
    if (step === "done") { setStep("idle"); return }
    setStep("pending")
    timer.current = setTimeout(() => setStep("done"), 2200)
  }
  const money = (v: string) => (hidden ? "R$ ••••" : v)

  return (
    <div className="wl-demo" role="group" aria-label="Exemplo da ShopEasy Wallet">
      <div className="wl-card">
        <svg className="wl-card-mark" aria-hidden="true"><use href="#logo" /></svg>
        <div className="wl-card-top">
          <span><Wallet aria-hidden="true" />ShopEasy Wallet</span>
          <em>Exemplo</em>
        </div>
        <p className="wl-label">
          Saldo disponível
          <button type="button" onClick={() => setHidden((h) => !h)} aria-label={hidden ? "Mostrar valores" : "Esconder valores"}>{hidden ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}</button>
        </p>
        <p className="wl-amount num" aria-live="polite">{money(step === "idle" ? "R$ 1.284,50" : "R$ 0,00")}</p>
        <dl>
          <div><dt>A liberar</dt><dd className="num">{money("R$ 62,30")}</dd></div>
          <div><dt>Chave padrão</dt><dd>PIX CPF do titular</dd></div>
        </dl>
        <button type="button" className="wl-withdraw" onClick={withdraw} disabled={step === "pending"}>
          {step === "done" ? <RotateCcw aria-hidden="true" /> : <ArrowDownToLine aria-hidden="true" />}
          {step === "done" ? "Ver de novo" : step === "pending" ? "Enviando…" : "Simular um saque"}
        </button>
      </div>

      <ul className="wl-rows" aria-live="polite">
        {step !== "idle" && (
          <li className="is-new">
            <i className={step}><ArrowUpRight aria-hidden="true" /></i>
            <span><b>Saque PIX</b><small>{step === "pending" ? "Aguardando a confirmação da transferência" : "A transferência foi confirmada"}</small></span>
            <span><b className="num">{money("R$ 1.284,50")}</b><em className={step}>{step === "pending" ? "Pendente" : "Concluído"}</em></span>
          </li>
        )}
        <li>
          <i className="done"><ArrowUpRight aria-hidden="true" /></i>
          <span><b>Saque PIX</b><small>Semana passada</small></span>
          <span><b className="num">{money("R$ 150,00")}</b><em className="done">Concluído</em></span>
        </li>
        {/* sempre duas linhas: a página não pula quando o saque simulado entra */}
        {step === "idle" && (
          <li>
            <i className="done"><ArrowUpRight aria-hidden="true" /></i>
            <span><b>Saque PIX</b><small>Mês passado</small></span>
            <span><b className="num">{money("R$ 42,90")}</b><em className="done">Concluído</em></span>
          </li>
        )}
      </ul>
    </div>
  )
}
