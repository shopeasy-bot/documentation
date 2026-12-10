"use client"

import { useEffect, useState } from "react"
import { Icon } from "@/components/site/icon"

export default function RedirectPage() {
  const [status, setStatus] = useState<"loading" | "redirecting" | "error">("loading")
  const [errorMessage, setErrorMessage] = useState("")

  useEffect(() => {
    async function fetchAuthUrl() {
      try {
        const searchParams = new URLSearchParams(window.location.search)
        const plan = searchParams.get("plan")
        const next = searchParams.get("next")

        const query = new URLSearchParams()
        if (plan) query.set("plan", plan)
        if (next) query.set("next", next)

        const response = await fetch(`/api/auth/discord?${query.toString()}`)
        const data = await response.json()

        if (!response.ok || !data.url) {
          setStatus("error")
          setErrorMessage("Não foi possível abrir o login do Discord.")
          return
        }

        setStatus("redirecting")
        await new Promise((resolve) => setTimeout(resolve, 2000))
        window.location.href = data.url
      } catch {
        setStatus("error")
        setErrorMessage("Não foi possível falar com o servidor do ShopEasy.")
      }
    }

    fetchAuthUrl()
  }, [])

  const error = status === "error"

  return (
    <main className="center-stage">
      <div className="wrap">
        <span className="badge-ic">{error ? <Icon name="alert" /> : <svg className="ic" aria-hidden="true"><use href="#discord" /></svg>}</span>
        <h1 className="display">{error ? "O login não abriu." : "Abrindo o login do Discord…"}</h1>
        <p className="lead" aria-live="polite">
          {error
            ? `${errorMessage} Tente de novo em alguns segundos.`
            : "Você vai entrar com a sua conta do Discord. O ShopEasy nunca vê a sua senha."}
        </p>
        {error ? (
          <div className="hero-actions">
            <button className="btn btn-ink btn-lg" onClick={() => window.location.reload()}>Tentar de novo</button>
            <a className="link" href="/">Voltar ao início</a>
          </div>
        ) : (
          <p className="checkout-safe"><Icon name="loader" className="ic spin" />Conexão segura pelo Discord OAuth2</p>
        )}
      </div>
    </main>
  )
}
