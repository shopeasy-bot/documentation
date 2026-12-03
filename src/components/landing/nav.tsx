"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"
import { FaDiscord } from "react-icons/fa6"
import { FiMenu, FiX } from "react-icons/fi"
import { cn } from "@/lib/cn"
import { display } from "./fonts"

const LINKS = [
  { id: "recursos", label: "Recursos" },
  { id: "dashboard", label: "Dashboard" },
  { id: "parceiros", label: "Parceiros" },
  { id: "como-funciona", label: "Como funciona" },
]

/** Barra flutuante com o item da seção visível destacado. */
export function LandingNav() {
  const [active, setActive] = useState<string | null>(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter((el): el is HTMLElement => !!el)
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
      },
      { rootMargin: "-45% 0px -50% 0px" },
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  const item = (selected: boolean) =>
    cn(
      "rounded-full px-3 py-1.5 text-sm transition-colors",
      selected ? "bg-white/[0.07] text-ln-text" : "text-ln-muted hover:text-ln-text",
    )

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-6">
      <nav
        aria-label="Principal"
        className="mx-auto flex max-w-6xl items-center gap-2 rounded-2xl border border-ln-line bg-ln-bg/80 py-2 pl-5 pr-2 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.7)] backdrop-blur-xl"
      >
        <Link href="/" className={cn(display.className, "mr-4 flex items-center gap-2 text-lg font-bold text-ln-text")}>
          <Image src="/shopeasy.svg" alt="" width={22} height={22} />
          ShopEasy
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <a key={l.id} href={`#${l.id}`} className={item(active === l.id)}>
              {l.label}
            </a>
          ))}
          <Link href="/plans" className={item(false)}>
            Planos
          </Link>
          <Link href="/docs" className={item(false)}>
            Documentação
          </Link>
        </div>

        <div className="ml-auto flex items-center gap-2">
          <Link href="/login" className="hidden px-3 py-2 text-sm font-medium text-ln-text hover:text-white sm:block">
            Entrar
          </Link>
          <Link
            href="/invite"
            target="_blank"
            className="flex items-center gap-2 rounded-full bg-ln-green px-4 py-2.5 text-sm font-semibold text-ln-green-ink shadow-[0_0_24px_-4px_rgba(74,222,128,0.6)] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ln-green"
          >
            <FaDiscord className="size-4" />
            <span className="hidden sm:inline">Adicionar ao Discord</span>
            <span className="sm:hidden">Adicionar</span>
          </Link>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            className="rounded-full p-2.5 text-ln-text hover:bg-white/5 lg:hidden"
          >
            {open ? <FiX className="size-5" /> : <FiMenu className="size-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="mx-auto mt-2 flex max-w-6xl flex-col rounded-2xl border border-ln-line bg-ln-bg/95 p-2 backdrop-blur-xl lg:hidden">
          {[...LINKS.map((l) => ({ href: `#${l.id}`, label: l.label })), { href: "/plans", label: "Planos" }, { href: "/docs", label: "Documentação" }, { href: "/login", label: "Entrar" }].map(
            (l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 text-ln-text hover:bg-white/5">
                {l.label}
              </a>
            ),
          )}
        </div>
      )}
    </header>
  )
}
