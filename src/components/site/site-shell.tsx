import type { ReactNode } from "react"
import "@/styles/site.css"
import "@/styles/site-v2.css"
import { cn } from "@/lib/cn"
import { archivo, ggsans } from "./fonts"
import { SiteSprite } from "./sprite"
import { SiteHeader } from "./site-header"
import { SiteFooter } from "./site-footer"

/** Invólucro de todas as páginas do site (fora da documentação): menu, conteúdo e rodapé no visual novo. */
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className={cn("se se-dark", archivo.variable, ggsans.variable)}>
      <SiteSprite />
      <SiteHeader />
      {children}
      <SiteFooter />
    </div>
  )
}

/** Cabeçalho verde das páginas internas: o mesmo campo do hero da home. */
export function PageHero({ title, lead, children, narrow }: { title: ReactNode; lead?: ReactNode; children?: ReactNode; narrow?: boolean }) {
  return (
    <section className={cn("page-hero", narrow && "narrow")}>
      <div className="wrap">
        <h1 className="display">{title}</h1>
        {lead && <p className="lead">{lead}</p>}
        {children}
      </div>
    </section>
  )
}
