import type { ReactNode } from "react"
import { cn } from "@/lib/cn"
import { body } from "@/components/landing/fonts"
import { LandingNav } from "@/components/landing/nav"
import { LandingFooter } from "@/components/landing/sections"

/** Layout só da home: menu flutuante e rodapé próprios, fora do layout do Fumadocs. */
export default function LandingLayout({ children }: { children: ReactNode }) {
  return (
    <div className={cn(body.className, "min-h-screen bg-ln-bg text-ln-text antialiased")}>
      <LandingNav />
      {children}
      <LandingFooter />
    </div>
  )
}
