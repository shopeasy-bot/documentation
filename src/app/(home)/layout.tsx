import type { ReactNode } from "react"
import { SiteShell } from "@/components/site/site-shell"

/** Páginas do site (planos, suporte, termos, blog...) no visual novo, com o mesmo menu e rodapé da home. */
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <SiteShell>
      <div className="page-main">{children}</div>
    </SiteShell>
  )
}
