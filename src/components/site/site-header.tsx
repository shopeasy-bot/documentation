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
 * (abrem ao passar o mouse ou com clique/teclado). Fixo no topo: ao rolar, vira uma pílula flutuante com fundo desfocado.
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
    document.documentElement.classList.toggle("se-menu-open", drawer)
    return () => { document.documentElement.style.overflow = ""; document.documentElement.classList.remove("se-menu-open") }
  }, [drawer])

  const openSoon = (label: string) => { if (closeTimer.current) clearTimeout(closeTimer.current); setPanel(label) }
  const closeSoon = () => { closeTimer.current = setTimeout(() => setPanel(null), 140) }

  return (
    <header ref={navRef} className={`tb${stuck ? " is-stuck" : ""}${drawer ? " is-open" : ""}`}>
      <div className="tb-bar">
        <Link className="tb-brand" href="/" aria-label="ShopEasy, início">
          <svg aria-hidden="true"><use href="#logo" /></svg>ShopEasy
        </Link>

        <ul className="tb-links">
          {NAV_GROUPS.map((g) => (
            <li key={g.label} onPointerEnter={(e) => e.pointerType === "mouse" && openSoon(g.label)} onPointerLeave={(e) => e.pointerType === "mouse" && closeSoon()}>
              <button className="tb-link" aria-expanded={panel === g.label} aria-controls={`menu-${g.label}`} onPointerDown={(e) => { lastPointer.current = e.pointerType }}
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
            <li key={l.href}><Link className="tb-link" href={l.href} aria-current={pathname === l.href ? "page" : undefined}>{l.label}</Link></li>
          ))}
        </ul>

        <div className="tb-end">
          <UserLink />
          <a className="btn btn-ink btn-sm" href="/invite">Criar minha loja<Icon name="arrow-right" className="ic arr" /></a>
          <button className="tb-menu" aria-label={drawer ? "Fechar menu" : "Abrir menu"} aria-expanded={drawer} aria-controls="se-drawer" onClick={() => setDrawer((o) => !o)}>
            <span aria-hidden="true" />
          </button>
        </div>
      </div>

      <div id="se-drawer" className="tb-drawer" hidden={!drawer}>
        <div className="tb-dscroll">
          {NAV_GROUPS.map((g, gi) => (
            <section key={g.label} className={`tb-dgroup${gi === 0 ? " is-main" : " is-compact"}`}>
              <h2>{g.label}</h2>
              <ul>
                {g.items.map((it, i) => (
                  <li key={it.href} style={{ "--i": i + gi * 3 } as React.CSSProperties}>
                    <Link href={it.href} onClick={() => setDrawer(false)}>
                      <span className="mi-ic"><Icon name={it.icon} /></span>
                      <b>{it.label}</b>
                      {gi === 0 ? <Icon name="arrow-right" className="ic go" /> : null}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <div className="tb-dfoot">
          <div className="tb-dlinks">
            <Link href="/plans" onClick={() => setDrawer(false)}>Planos</Link>
            <Link href="/login" onClick={() => setDrawer(false)}>Entrar</Link>
          </div>
          <a className="btn btn-ink btn-lg full" href="/invite">Criar minha loja grátis<Icon name="arrow-right" className="ic arr" /></a>
        </div>
      </div>
    </header>
  )
}

function MenuPanel({ group, open, pathname }: { group: NavGroup; open: boolean; pathname: string }) {
  return (
    <div id={`menu-${group.label}`} className="tb-panel" data-open={open || undefined}>
      <ul>
        {group.items.map((it) => (
          <li key={it.href}>
            <Link className="tb-item" href={it.href} aria-current={pathname === it.href ? "page" : undefined}>
              <span className="mi-ic"><Icon name={it.icon} /></span>
              <span className="mi-text"><b>{it.label}</b><small>{it.desc}</small></span>
            </Link>
          </li>
        ))}
      </ul>
      {group.label === "Produto" ? (
        <a className="tb-cta" href="/invite">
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

  if (loading || !user) return <Link className="tb-login" href="/login">Entrar</Link>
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
