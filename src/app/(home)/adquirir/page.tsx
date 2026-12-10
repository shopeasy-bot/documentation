"use client"

import { Suspense, useEffect, useState } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import Link from "next/link"
import settings from "@/../settings.json"
import { Icon } from "@/components/site/icon"
import { LADDER } from "@/lib/plan-ladder"

function AdquirirContent() {
  const params = useSearchParams()
  const router = useRouter()
  const [status, setStatus] = useState<"idle" | "loading" | "redirecting" | "error">("idle")

  const planName = params.get("plan") ?? ""
  const plan = settings.plans.find(
    (p) => p.name.toLowerCase() === planName.toLowerCase() && !p.enterprise && p.price !== "Grátis",
  )

  useEffect(() => {
    if (!plan) router.replace("/plans")
  }, [plan, router])

  async function handleCheckout() {
    setStatus("loading")
    try {
      const res = await fetch(`/api/auth/discord?plan=${encodeURIComponent(planName.toLowerCase())}`)
      const data = await res.json()
      if (!res.ok || !data.url) { setStatus("error"); return }
      setStatus("redirecting")
      await new Promise((r) => setTimeout(r, 1200))
      window.location.href = data.url
    } catch {
      setStatus("error")
    }
  }

  if (!plan) return <div className="checkout-wait" aria-busy="true" />

  const info = LADDER[plan.name]
  const busy = status === "loading" || status === "redirecting"

  return (
    <div className="checkout">
      <div className="checkout-copy">
        <p className="kicker">Assinatura mensal</p>
        <h1 className="display">Plano {plan.name}</h1>
        <p className="lead">{info?.for ?? plan.description} Entre com o Discord para escolher o servidor e pagar por PIX ou cartão.</p>
        {status === "error" && <p className="notice err" role="alert">Não foi possível iniciar o pagamento. Tente de novo em alguns segundos.</p>}
        <div className="hero-actions">
          <button className="btn btn-ink btn-lg" onClick={handleCheckout} disabled={busy}>
            {busy ? <Icon name="loader" className="ic spin" /> : <Icon name="login" />}
            {status === "redirecting" ? "Abrindo o Discord…" : status === "loading" ? "Aguarde…" : "Assinar com o Discord"}
          </button>
          <Link className="link" href="/plans">Ver todos os planos</Link>
        </div>
        <p className="checkout-safe"><Icon name="shield" />Login oficial do Discord (OAuth2). Cancele quando quiser, sem fidelidade.</p>
      </div>

      <article className="slip" aria-label={`Resumo do plano ${plan.name}`}>
        <div className="receipt-head"><strong>Plano {plan.name}</strong><span>ShopEasy</span></div>
        {info?.plus && <p className="slip-plus">{info.plus}</p>}
        <ul className="slip-items">
          {(info?.items ?? plan.features.filter((f) => f.enabled).map((f) => f.label)).map((t) => (
            <li key={t}><Icon name="check" />{t}</li>
          ))}
        </ul>
        <div className="receipt-total">
          <span><small>Cobrança</small><b>mensal</b></span>
          <span style={{ textAlign: "right" }}><small>Total</small><span className="cond num">{plan.price}</span></span>
        </div>
        <p className="receipt-foot">0% de comissão do ShopEasy sobre as suas vendas.</p>
      </article>
    </div>
  )
}

export default function AdquirirPage() {
  return (
    <main className="checkout-page">
      <div className="wrap">
        <Suspense fallback={<div className="checkout-wait" aria-busy="true" />}>
          <AdquirirContent />
        </Suspense>
      </div>
    </main>
  )
}
