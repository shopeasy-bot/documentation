import type { ReactNode } from "react"
import { SiteShell } from "@/components/site/site-shell"

/** Home: menu, rodapé e visual do site (direção "Comprovante"), fora do layout do Fumadocs. */
export default function LandingLayout({ children }: { children: ReactNode }) {
  return <SiteShell>{children}</SiteShell>
}
