"use client"

import Lenis from "lenis"
import "lenis/dist/lenis.css"
import { useEffect } from "react"

/**
 * Rolagem suave da home (Lenis): a página desliza com inércia em vez de pular a cada giro da roda do mouse.
 * Links de âncora (#pagamentos, #ia...) também deslizam, parando abaixo do menu fixo.
 * Desligada para quem pede movimento reduzido; no toque, o celular mantém a rolagem nativa.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => 1 - Math.pow(1 - t, 4),
      anchors: { offset: -84 },
      autoRaf: true,
    })
    return () => lenis.destroy()
  }, [])
  return null
}
