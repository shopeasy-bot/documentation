"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { useUser } from "@/context/user"
import { NAV_LINKS } from "./nav-data"

/** Menu do site: verde, com o CTA principal. No celular abre uma gaveta com os mesmos links. */
export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [open])

  return (
    <header className="nav">
      <div className="wrap">
        <Link className="brand" href="/" aria-label="ShopEasy, início">
          <svg aria-hidden="true"><use href="#logo" style={{ color: "var(--tinta)" }} /></svg>ShopEasy
        </Link>
        <ul className="nav-links">
          {NAV_LINKS.map((l) => (
            <li key={l.href}><Link href={l.href} aria-current={pathname === l.href ? "page" : undefined}>{l.label}</Link></li>
          ))}
        </ul>
        <div className="nav-end">
          <UserLink />
          <a className="btn btn-ink" href="/invite">Iniciar sua loja agora</a>
          <button className="menu-btn" aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} aria-controls="se-drawer" onClick={() => setOpen((o) => !o)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>
      <div id="se-drawer" className="drawer" hidden={!open}>
        <div className="wrap">
          <ul>
            {NAV_LINKS.map((l) => <li key={l.href}><Link href={l.href} onClick={() => setOpen(false)}>{l.label}</Link></li>)}
            <li><Link href="/login" onClick={() => setOpen(false)}>Entrar na dashboard</Link></li>
          </ul>
          <a className="btn btn-ink" href="/invite">Iniciar sua loja agora</a>
        </div>
      </div>
    </header>
  )
}

/** "Entrar" para visitantes; avatar e "Sair" para quem já entrou com o Discord. */
function UserLink() {
  const { user, loading, logout } = useUser()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const onDown = (e: MouseEvent) => ref.current && !ref.current.contains(e.target as Node) && setOpen(false)
    document.addEventListener("mousedown", onDown)
    return () => document.removeEventListener("mousedown", onDown)
  }, [])

  if (loading || !user) return <Link className="login" href="/login">Entrar</Link>
  return (
    <div className="nav-user" ref={ref}>
      <button className="user-btn" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <Image src={user.avatarUrl} alt="" width={28} height={28} unoptimized />
        <span>{user.globalName}</span>
      </button>
      {open && (
        <div className="user-menu">
          <p><b>{user.globalName}</b><span>@{user.username}</span></p>
          <a href="/login">Abrir a dashboard</a>
          <button onClick={async () => { setOpen(false); await logout() }}>Sair</button>
        </div>
      )}
    </div>
  )
}
