"use client"

import { useEffect } from "react"

/** Interações da home: etapas da venda (abas que avançam sozinhas) e QR ilustrativo. */
export function HomeInteractions() {
  useEffect(() => {
    const root = document.querySelector(".se")
    root?.classList.add("se-js")
    const off: Array<() => void> = []
    const on = <K extends keyof HTMLElementEventMap>(el: HTMLElement, ev: K, fn: (e: HTMLElementEventMap[K]) => void) => {
      el.addEventListener(ev, fn)
      off.push(() => el.removeEventListener(ev, fn))
    }

    // Etapas da venda.
    const tabs = [...document.querySelectorAll<HTMLButtonElement>('.se .lp-steps [role="tab"]')]
    const channels: Record<string, [string, string]> = {
      p1: ["loja", "Produtos da Pixel Store"],
      p2: ["carrinho-lucas", "Só você e a equipe veem este canal"],
      p3: ["carrinho-lucas", "Pagamento"],
      p4: ["@ Pixel Store", "Mensagem direta"],
    }
    const select = (tab: HTMLButtonElement, focus = false) => {
      for (const t of tabs) {
        const active = t === tab
        t.setAttribute("aria-selected", String(active))
        t.tabIndex = active ? 0 : -1
        const panel = document.getElementById(t.getAttribute("aria-controls") ?? "")
        if (panel) panel.hidden = !active
      }
      const [ch, topic] = channels[tab.getAttribute("aria-controls") ?? "p1"]
      const name = document.getElementById("win-channel")
      const hash = document.querySelector("#win-title .hash")
      const top = document.getElementById("win-topic")
      if (name) name.textContent = ch.replace(/^@ /, "")
      if (hash) hash.textContent = ch.startsWith("@") ? "@" : "#"
      if (top) top.textContent = topic
      if (focus) tab.focus()
    }
    // Avanço automático: a barra da etapa ativa enche (CSS) e, ao terminar, passa para a próxima.
    // Para quando a pessoa escolhe uma etapa; pausa fora da tela, com o mouse em cima e com movimento reduzido.
    const flow = document.querySelector<HTMLElement>(".se .lp-flow")
    const stopAuto = () => flow?.classList.remove("is-auto")
    if (flow && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      flow.classList.add("is-auto")
      const io = new IntersectionObserver(([e]) => flow.classList.toggle("is-visible", e.isIntersecting), { threshold: 0.35 })
      io.observe(flow)
      off.push(() => io.disconnect())
      tabs.forEach((t, i) => {
        const bar = t.querySelector<HTMLElement>(".prog")
        if (bar) on(bar, "animationend", () => flow.classList.contains("is-auto") && select(tabs[(i + 1) % tabs.length]))
      })
    }

    tabs.forEach((t, i) => {
      on(t, "click", () => { stopAuto(); select(t) })
      on(t, "keydown", (e) => {
        const k = ({ ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 } as Record<string, number>)[e.key]
        if (k || e.key === "Home" || e.key === "End") stopAuto()
        if (k) { e.preventDefault(); select(tabs[(i + k + tabs.length) % tabs.length], true) }
        if (e.key === "Home") { e.preventDefault(); select(tabs[0], true) }
        if (e.key === "End") { e.preventDefault(); select(tabs[tabs.length - 1], true) }
      })
    })

    // QR ilustrativo (determinístico, não é um PIX válido).
    const qr = document.getElementById("qr")
    if (qr && !qr.childElementCount) {
      const n = 29
      let seed = 7
      const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
      const finder = (x: number, y: number) => {
        for (const [cx, cy] of [[0, 0], [n - 7, 0], [0, n - 7]]) {
          const dx = x - cx, dy = y - cy
          if (dx >= 0 && dx < 7 && dy >= 0 && dy < 7) {
            const edge = dx === 0 || dy === 0 || dx === 6 || dy === 6
            const core = dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4
            return edge || core ? 1 : 0
          }
          if (dx >= -1 && dx <= 7 && dy >= -1 && dy <= 7) return 0
        }
        return -1
      }
      let d = ""
      for (let y = 0; y < n; y++)
        for (let x = 0; x < n; x++) {
          const f = finder(x, y)
          if (f === 1 || (f === -1 && rnd() > 0.52)) d += `M${x} ${y}h1v1h-1z`
        }
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path")
      path.setAttribute("d", d)
      path.setAttribute("fill", "#111318")
      qr.appendChild(path)
    }

    return () => {
      off.forEach((f) => f())
    }
  }, [])
  return null
}
