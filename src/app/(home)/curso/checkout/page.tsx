"use client"

import { Suspense, useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { QRCodeSVG } from "qrcode.react"
import { useUser } from "@/context/user"
import { Icon } from "@/components/site/icon"


const COURSE_ID = "vendas-discord"
const LAUNCH_DATE = new Date(2026, 9, 1); // DISPLAY ONLY — mantenha em sincronia com api/src/lib/courses.ts
const LAUNCH_LABEL = "1º de outubro";
const POLL_INTERVAL_MS = 4000

type Method = "pix" | "card"
type Status = "idle" | "loading" | "pix" | "redirecting" | "error" | "already-owned"

interface PixPayment {
  orderId: string
  pixCopiaECola: string
  totalPrice: number
}

function CheckoutContent() {
  const { user, loading: userLoading } = useUser()
  const router = useRouter()

  const [checkingAccess, setCheckingAccess] = useState(true)
  const [status, setStatus] = useState<Status>("idle")
  const [pix, setPix] = useState<PixPayment | null>(null)
  const [copied, setCopied] = useState(false)
  const redirectedToLogin = useRef(false)

  const now = new Date()
  const isPreLaunch = now < LAUNCH_DATE
  const currentPrice = isPreLaunch ? "R$ 10,90" : "R$ 20,90"
  const otherPrice = isPreLaunch ? "R$ 20,90" : "R$ 10,90"

  useEffect(() => {
    if (userLoading) return
    if (!user) {
      if (!redirectedToLogin.current) {
        redirectedToLogin.current = true
        router.replace(`/login?next=${encodeURIComponent("/curso/checkout")}`)
      }
      return
    }

    fetch(`/api/courses/${COURSE_ID}/access`)
      .then((r) => (r.ok ? r.json() : { hasAccess: false }))
      .then((data) => { if (data?.hasAccess) setStatus("already-owned") })
      .catch(() => {})
      .finally(() => setCheckingAccess(false))
  }, [user, userLoading, router])

  async function startCheckout(method: Method) {
    setStatus("loading")
    try {
      const res = await fetch("/api/courses/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ courseId: COURSE_ID, method }),
      })
      const data = await res.json().catch(() => null)

      if (res.status === 409) { setStatus("already-owned"); return }
      if (res.status === 401) {
        router.replace(`/login?next=${encodeURIComponent("/curso/checkout")}`)
        return
      }
      if (!res.ok || !data) { setStatus("error"); return }

      if (data.provider === "stripe") {
        setStatus("redirecting")
        window.location.href = data.checkoutUrl
        return
      }

      if (data.provider === "efi") {
        setPix({ orderId: data.orderId, pixCopiaECola: data.pixCopiaECola, totalPrice: data.totalPrice })
        setStatus("pix")
      }
    } catch {
      setStatus("error")
    }
  }

  // Polling do status do PIX até a confirmação do pagamento.
  useEffect(() => {
    if (!pix) return
    const interval = setInterval(async () => {
      try {
        const res = await fetch(`/api/courses/orders/${pix.orderId}`, { cache: "no-store" })
        if (!res.ok) return
        const data = await res.json()
        if (data?.pedding === false) {
          clearInterval(interval)
          router.push("/curso/sucesso")
        }
      } catch {}
    }, POLL_INTERVAL_MS)
    return () => clearInterval(interval)
  }, [pix, router])

  async function copyCode() {
    if (!pix) return
    try {
      await navigator.clipboard.writeText(pix.pixCopiaECola)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {}
  }

  if (userLoading || !user || checkingAccess) {
    return <div className="checkout-wait" aria-busy="true" />
  }

  if (status === "already-owned") {
    return (
      <div className="checkout-copy">
        <span className="badge-ic"><Icon name="circle-check" /></span>
        <h1 className="display">Você já garantiu seu acesso.</h1>
        <div className="hero-actions"><a className="btn btn-ink btn-lg" href="/curso">Voltar para a página do curso</a></div>
      </div>
    )
  }

  const items = [
    "5 módulos e 20 aulas em vídeo",
    "Encontros ao vivo mensais",
    "Acesso vitalício, pagamento único",
    "Atualizações futuras inclusas",
  ]

  if (status === "pix" && pix) {
    return (
      <div className="checkout">
        <div className="checkout-copy">
          <p className="kicker">Curso de Vendas no Discord</p>
          <h1 className="display">Pague com PIX.</h1>
          <p className="lead">Escaneie o QR code ou copie o código no app do seu banco. O acesso é liberado assim que o pagamento for confirmado.</p>
          <div className="hero-actions">
            <button type="button" className="btn btn-ink btn-lg" onClick={copyCode}>
              <Icon name={copied ? "check" : "copy"} />{copied ? "Código copiado" : "Copiar código PIX"}
            </button>
          </div>
          <p className="checkout-safe" aria-live="polite"><Icon name="loader" className="ic spin" />Aguardando a confirmação do pagamento…</p>
        </div>
        <article className="slip pix-slip">
          <div className="receipt-head"><strong>PIX</strong><span>ShopEasy</span></div>
          <div className="pix-qr"><QRCodeSVG value={pix.pixCopiaECola} size={220} /></div>
          <div className="receipt-total">
            <span><small>Curso</small><b>Vendas no Discord</b></span>
            <span style={{ textAlign: "right" }}><small>Total</small><span className="cond num">R$ {pix.totalPrice.toFixed(2).replace(".", ",")}</span></span>
          </div>
        </article>
      </div>
    )
  }

  const busy = status === "loading" || status === "redirecting"

  return (
    <div className="checkout">
      <div className="checkout-copy">
        <p className="kicker">Você está adquirindo</p>
        <h1 className="display">Curso de Vendas no Discord</h1>
        {isPreLaunch && <p className="lead">Preço de pré-venda, válido até {LAUNCH_LABEL}. Depois, {otherPrice}.</p>}
        {status === "error" && <p className="notice err" role="alert">Não foi possível iniciar o pagamento. Tente de novo em alguns segundos.</p>}
        <div className="hero-actions">
          <button className="btn btn-ink btn-lg" onClick={() => startCheckout("pix")} disabled={busy}>
            {status === "loading" ? <Icon name="loader" className="ic spin" /> : <Icon name="qr" />}Pagar com PIX
          </button>
          <button className="btn btn-ghost btn-lg" onClick={() => startCheckout("card")} disabled={busy}>
            {status === "redirecting" ? <Icon name="loader" className="ic spin" /> : <Icon name="card" />}Pagar com cartão
          </button>
        </div>
        <p className="checkout-safe"><Icon name="shield" />Login oficial do Discord (OAuth2). <a className="link" href="/curso">Voltar para o curso</a></p>
      </div>
      <article className="slip" aria-label="Resumo da compra">
        <div className="receipt-head"><strong>Curso de Vendas no Discord</strong><span>ShopEasy</span></div>
        <ul className="slip-items">{items.map((t) => <li key={t}><Icon name="check" />{t}</li>)}</ul>
        <div className="receipt-total">
          <span>{isPreLaunch && <><small>Depois</small><s>{otherPrice}</s></>}</span>
          <span style={{ textAlign: "right" }}><small>Total</small><span className="cond num">{currentPrice}</span></span>
        </div>
        <p className="receipt-foot">Pagamento único, sem mensalidade.</p>
      </article>
    </div>
  )
}

export default function CourseCheckoutPage() {
  return (
    <main className="checkout-page">
      <div className="wrap">
        <Suspense fallback={<div className="checkout-wait" aria-busy="true" />}>
          <CheckoutContent />
        </Suspense>
      </div>
    </main>
  )
}
