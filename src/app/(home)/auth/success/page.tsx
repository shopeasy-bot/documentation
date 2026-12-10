"use client"

import Link from "next/link"
import { Icon } from "@/components/site/icon"

export default function SuccessPage() {
  return (
    <main className="center-stage">
      <div className="wrap">
        <span className="badge-ic"><Icon name="circle-check" /></span>
        <h1 className="display">Login feito. Bem-vindo ao ShopEasy.</h1>
        <p className="lead">Você entrou no servidor oficial do ShopEasy no Discord, onde saem as atualizações e os avisos.</p>
        <ul className="hero-points">
          <li><svg className="ic" aria-hidden="true"><use href="#discord" /></svg>Servidor oficial: adicionado</li>
          <li><Icon name="bell" />Avisos: ativados</li>
        </ul>
        <div className="hero-actions">
          <Link className="btn btn-ink btn-lg" href="/">Voltar ao início</Link>
          <Link className="link" href="/docs">Ler a documentação</Link>
        </div>
      </div>
    </main>
  )
}
