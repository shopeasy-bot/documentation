"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { useUser } from "@/context/user"
import { Icon } from "./icon"
import { NAV_GROUPS, NAV_LINKS, type NavGroup } from "./nav-data"

/**
 * Menu do site. No desktop, "Produto" e "Recursos" abrem painéis com ícone e uma linha sobre cada destino
 * (abrem ao passar o mouse ou com clique/teclado). Fixo no topo: ganha fundo claro quando a página rola.
 * No celular abre uma gaveta com os mesmos grupos.
 */
export function SiteHeader() {
  const [drawer, setDrawer] = useState(false)
  const [panel, setPanel] = useState<string | null>(null)
  const [stuck, setStuck] = useState(false)
  const pathname = usePathname()
  const navRef = useRef<HTMLElement>(null)
  const lastPointer = useRef<string | null>(null)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => { setDrawer(false); setPanel(null) }, [pathname])
  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setPanel(null); setDrawer(false) } }
    const onDown = (e: MouseEvent) => navRef.current && !navRef.current.contains(e.target as Node) && setPanel(null)
    document.addEventListener("keydown", onKey)
    document.addEventListener("mousedown", onDown)
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("mousedown", onDown) }
  }, [])
  useEffect(() => {
    document.documentElement.style.overflow = drawer ? "hidden" : ""
    return () => { document.documentElement.style.overflow = "" }
  }, [drawer])

  const openSoon = (label: string) => { if (closeTimer.current) clearTimeout(closeTimer.current); setPanel(label) }
  const closeSoon = () => { closeTimer.current = setTimeout(() => setPanel(null), 140) }

  return (
    <header ref={navRef} className={`nav${pathname === "/" ? " nav-light" : ""}${stuck ? " is-stuck" : ""}${drawer ? " is-open" : ""}`}>
      <div className="wrap">
        <Link className="brand" href="/" aria-label="ShopEasy, início">
          <svg aria-hidden="true"><use href="#logo" style={{ color: "var(--tinta)" }} /></svg>ShopEasy
        </Link>

        <ul className="nav-links">
          {NAV_GROUPS.map((g) => (
            <li key={g.label} className="nav-group" onPointerEnter={(e) => e.pointerType === "mouse" && openSoon(g.label)} onPointerLeave={(e) => e.pointerType === "mouse" && closeSoon()}>
              <button className="nav-trigger" aria-expanded={panel === g.label} aria-controls={`menu-${g.label}`} onPointerDown={(e) => { lastPointer.current = e.pointerType }}
                onClick={() => {
                  // Com mouse o painel já abriu ao passar por cima: o clique mantém aberto. Toque e teclado alternam.
                  const mouse = lastPointer.current === "mouse"
                  lastPointer.current = null
                  setPanel((p) => (mouse ? g.label : p === g.label ? null : g.label))
                }}>
                {g.label}<Icon name="chevron-down" className="ic chev" />
              </button>
              <MenuPanel group={g} open={panel === g.label} pathname={pathname} />
            </li>
          ))}
          {NAV_LINKS.map((l) => (
            <li key={l.href}><Link className="nav-trigger" href={l.href} aria-current={pathname === l.href ? "page" : undefined}>{l.label}</Link></li>
          ))}
        </ul>

        <div className="nav-end">
          <UserLink />
          <a className="btn btn-ink" href="/invite">Iniciar sua loja agora</a>
          <button className="menu-btn" aria-label={drawer ? "Fechar menu" : "Abrir menu"} aria-expanded={drawer} aria-controls="se-drawer" onClick={() => setDrawer((o) => !o)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {drawer ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      <div id="se-drawer" className="drawer" hidden={!drawer}>
        <div className="wrap">
          {NAV_GROUPS.map((g) => (
            <section key={g.label} className="drawer-group">
              <h2>{g.label}</h2>
              <ul>
                {g.items.map((it) => (
                  <li key={it.href}>
                    <Link href={it.href} onClick={() => setDrawer(false)}>
                      <span className="mi-ic"><Icon name={it.icon} /></span>
                      <span className="mi-text"><b>{it.label}</b><small>{it.desc}</small></span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
          <div className="drawer-links">
            <Link href="/plans" onClick={() => setDrawer(false)}>Planos</Link>
            <Link href="/login" onClick={() => setDrawer(false)}>Entrar na dashboard</Link>
          </div>
          <a className="btn btn-ink full" href="/invite"><Icon name="rocket" />Iniciar sua loja agora</a>
        </div>
      </div>
    </header>
  )
}

function MenuPanel({ group, open, pathname }: { group: NavGroup; open: boolean; pathname: string }) {
  return (
    <div id={`menu-${group.label}`} className="menu-panel" data-open={open || undefined}>
      <ul>
        {group.items.map((it) => (
          <li key={it.href}>
            <Link className="menu-item" href={it.href} aria-current={pathname === it.href ? "page" : undefined}>
              <span className="mi-ic"><Icon name={it.icon} /></span>
              <span className="mi-text"><b>{it.label}</b><small>{it.desc}</small></span>
            </Link>
          </li>
        ))}
      </ul>
      {group.label === "Produto" ? (
        <a className="menu-cta" href="/invite">
          <span><b>Comece grátis</b><small>Adicione o bot e venda hoje. Sem cartão.</small></span>
          <Icon name="arrow-right" />
        </a>
      ) : (
        <a className="menu-cta" href="/login">
          <span><b>Abrir a dashboard</b><small>Vendas, produtos e pagamentos no navegador.</small></span>
          <Icon name="arrow-right" />
        </a>
      )}
    </div>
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
