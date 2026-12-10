"use client"

import { useCallback, useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { Icon, type IconName } from "@/components/site/icon"


interface PreviewData {
  guildId: string
  guildName?: string
  expiresAt: string
}

type Stage =
  | "loading"
  | "invalid"
  | "redirecting"
  | "ready"
  | "confirming"
  | "success"
  | "success-no-push"
  | "denied"
  | "error"

function urlBase64ToUint8Array(base64String: string): Uint8Array {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4)
  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/")
  const rawData = atob(base64)
  const outputArray = new Uint8Array(rawData.length)
  for (let i = 0; i < rawData.length; i++) {
    outputArray[i] = rawData.charCodeAt(i)
  }
  return outputArray
}

export default function NotificationAuthorizePage() {
  const params = useParams<{ token: string }>()
  const token = params?.token ?? ""

  const [stage, setStage] = useState<Stage>("loading")
  const [preview, setPreview] = useState<PreviewData | null>(null)
  const [errorMessage, setErrorMessage] = useState("")

  useEffect(() => {
    if (!token) {
      setStage("invalid")
      return
    }

    let cancelled = false

    async function run() {
      try {
        const [previewRes, meRes] = await Promise.all([
          fetch(`/api/notifications/authorize/${encodeURIComponent(token)}`, { cache: "no-store" }),
          fetch("/api/auth/me", { cache: "no-store" }),
        ])

        if (cancelled) return

        if (!previewRes.ok) {
          setStage("invalid")
          return
        }

        const previewData = (await previewRes.json().catch(() => null)) as PreviewData | null
        if (!previewData?.guildId) {
          setStage("invalid")
          return
        }
        setPreview(previewData)

        const me = meRes.ok ? await meRes.json().catch(() => null) : null
        if (!me) {
          setStage("redirecting")
          const next = `/notifications/authorize/${token}`
          window.location.href = `/login?next=${encodeURIComponent(next)}`
          return
        }

        setStage("ready")
      } catch {
        if (!cancelled) setStage("invalid")
      }
    }

    run()
    return () => {
      cancelled = true
    }
  }, [token])

  const handleAuthorize = useCallback(async () => {
    if (!preview) return
    setStage("confirming")
    setErrorMessage("")

    try {
      const confirmRes = await fetch(`/api/notifications/authorize/${encodeURIComponent(token)}/confirm`, {
        method: "POST",
      })

      if (!confirmRes.ok) {
        const data = await confirmRes.json().catch(() => null)
        setErrorMessage(
          data?.error ??
            "Não foi possível confirmar a autorização. O link pode ter expirado, já ter sido usado, ou pertencer a outra conta.",
        )
        setStage("error")
        return
      }

      if (!("serviceWorker" in navigator) || !("PushManager" in window)) {
        setStage("success-no-push")
        return
      }

      const vapidPublicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY
      if (!vapidPublicKey) {
        setStage("success-no-push")
        return
      }

      const permission = await Notification.requestPermission()
      if (permission !== "granted") {
        setStage("denied")
        return
      }

      await navigator.serviceWorker.register("/sw.js")
      const registration = await navigator.serviceWorker.ready
      const subscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(vapidPublicKey) as BufferSource,
      })

      const subJson = subscription.toJSON()

      const subscribeRes = await fetch("/api/notifications/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          guildId: preview.guildId,
          endpoint: subJson.endpoint,
          keys: { p256dh: subJson.keys?.p256dh, auth: subJson.keys?.auth },
        }),
      })

      if (!subscribeRes.ok) {
        setStage("success-no-push")
        return
      }

      setStage("success")
    } catch {
      setErrorMessage(
        "A autorização foi confirmada, mas não foi possível ativar as notificações do navegador agora. Tente novamente mais tarde.",
      )
      setStage("success-no-push")
    }
  }, [preview, token])

  const result: Partial<Record<Stage, { icon: IconName; tone: "ok" | "warn" | "err"; title: string; text: string }>> = {
    invalid: { icon: "warning", tone: "err", title: "Link inválido ou expirado", text: "Este link de autorização não vale mais. Gere um novo pelo menu de Integrações do bot no Discord." },
    success: { icon: "circle-check", tone: "ok", title: "Notificações ativadas", text: "Você vai receber um aviso neste navegador sempre que uma venda for feita neste servidor." },
    "success-no-push": { icon: "circle-check", tone: "ok", title: "Autorização confirmada", text: errorMessage || "A autorização foi confirmada, mas não foi possível ativar as notificações neste navegador. Você pode tentar de novo mais tarde por este mesmo link." },
    denied: { icon: "warning", tone: "warn", title: "O navegador bloqueou as notificações", text: "A autorização foi confirmada, mas o navegador não tem permissão para mostrar notificações. Ative as notificações deste site nas configurações do navegador e abra este link de novo." },
    error: { icon: "warning", tone: "err", title: "Não foi possível autorizar", text: errorMessage },
  }
  const done = result[stage]

  return (
    <main>
      <section className="page-hero narrow">
        <div className="wrap">
          <p className="kicker exclusive-kicker"><Icon name="bell" />Alertas de venda</p>
          <h1 className="display">Autorizar notificações</h1>
        </div>
      </section>
      <section className="page">
        <div className="wrap">
          <div className="card form-card notify-card">
            {(stage === "loading" || stage === "redirecting") && (
              <p className="notify-wait" aria-live="polite">
                <Icon name="loader" className="ic spin" />
                {stage === "loading" ? "Verificando o link de autorização…" : "Você precisa entrar com o Discord para continuar. Abrindo o login…"}
              </p>
            )}

            {(stage === "ready" || stage === "confirming") && preview && (
              <>
                <div className="notify-server">
                  <span className="itile"><Icon name="shield" /></span>
                  <div>
                    <h2 className="section-title">{preview.guildName ?? `Servidor ${preview.guildId}`}</h2>
                    <p className="muted">Este servidor quer enviar um aviso no seu navegador sempre que uma venda for feita.</p>
                  </div>
                </div>
                <p className="notice">Ao autorizar, você permite que o ShopEasy envie notificações para este navegador em nome deste servidor. Você pode revogar a autorização a qualquer momento pelo Discord.</p>
                <button type="button" className="btn btn-ink btn-lg full" onClick={handleAuthorize} disabled={stage === "confirming"}>
                  {stage === "confirming" ? <><Icon name="loader" className="ic spin" />Autorizando…</> : <><Icon name="bell" />Autorizar notificações</>}
                </button>
              </>
            )}

            {done && (
              <div className={`notify-result ${done.tone}`} role="status">
                <span className="notify-ic"><Icon name={done.icon} /></span>
                <h2 className="section-title">{done.title}</h2>
                <p className="muted">{done.text}</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}
