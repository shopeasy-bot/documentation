"use client"

import Link from "next/link"
import { Icon } from "@/components/site/icon"

export default function ErrorAuthPage() {
  return (
    <main className="center-stage">
      <div className="wrap">
        <span className="badge-ic"><Icon name="alert" /></span>
        <h1 className="display">Não foi possível entrar com o Discord.</h1>
        <p className="lead">O login foi interrompido antes de terminar. Confira a sua conexão e tente de novo. Se continuar, fale com o suporte.</p>
        <div className="hero-actions">
          <Link className="btn btn-ink btn-lg" href="/login"><Icon name="login" />Tentar de novo</Link>
          <Link className="link" href="/support">Falar com o suporte</Link>
        </div>
      </div>
    </main>
  )
}
