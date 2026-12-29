"use client"

import { animate, motion, useInView, useReducedMotion } from "motion/react"
import { useEffect, useRef, useState, type ReactNode } from "react"

const EASE = [0.2, 0.8, 0.2, 1] as const

/** Entra com um deslize curto quando aparece na tela. Usado com parcimônia: títulos e blocos principais. */
export function Reveal({ children, delay = 0, y = 18, className }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className ? `lp-reveal ${className}` : "lp-reveal"}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.7, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  )
}

/** Grade cujas células entram em sequência. Os filhos diretos precisam ser <RevealItem>. */
export function RevealGroup({ children, className, as = "div" }: { children: ReactNode; className?: string; as?: "div" | "ul" | "ol" }) {
  const reduce = useReducedMotion()
  const Tag = motion[as]
  return (
    <Tag
      className={className ? `lp-reveal ${className}` : "lp-reveal"}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}
    >
      {children}
    </Tag>
  )
}

export function RevealItem({ children, className, as = "div" }: { children: ReactNode; className?: string; as?: "div" | "li" | "article" }) {
  const Tag = motion[as]
  return (
    <Tag
      className={className ? `lp-reveal ${className}` : "lp-reveal"}
      variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } }}
    >
      {children}
    </Tag>
  )
}

/** Número que conta até o valor quando aparece. O texto final já vem no HTML (SEO e leitores de tela). */
export function CountUp({ to, prefix = "", suffix = "", decimals = 0 }: { to: number; prefix?: string; suffix?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" })
  const reduce = useReducedMotion()
  const fmt = (v: number) => prefix + v.toLocaleString("pt-BR", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix
  const [text, setText] = useState(fmt(to))

  useEffect(() => {
    if (!reduce && !inView) setText(fmt(0))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (!inView || reduce) return
    const controls = animate(0, to, { duration: 1.4, ease: EASE, onUpdate: (v) => setText(fmt(v)) })
    return () => controls.stop()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce, to])

  return <span ref={ref}>{text}</span>
}

/**
 * Número em que cada dígito rola para cima até o valor, como num placar, quando aparece na tela.
 * Cada coluna tem 0–9 duas vezes, então todo dígito dá uma volta inteira antes de parar.
 * O HTML do servidor já vem com o valor final (sem JavaScript e para leitores de tela fica certo).
 */
export function RollNumber({ value, prefix = "", suffix = "" }: { value: string; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" })
  const reduce = useReducedMotion()
  const [phase, setPhase] = useState<"final" | "armed" | "rolling" | "done">("final")

  useEffect(() => {
    if (!reduce && !inView) setPhase("armed")
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  useEffect(() => {
    if (inView && phase === "armed") requestAnimationFrame(() => setPhase("rolling"))
    // terminou de rolar: tira o esmaecido das bordas para os dígitos ficarem nítidos
    if (phase === "rolling") { const t = setTimeout(() => setPhase("done"), 2400); return () => clearTimeout(t) }
  }, [inView, phase])

  const digits = value.split("")
  // dentro de inline-flex os espaços das pontas somem: troca por espaço fixo
  const nb = (t: string) => t.replace(/ /g, " ")
  return (
    <span ref={ref} className={`roll${phase === "rolling" ? " is-rolling" : phase === "done" ? " is-done" : ""}`} aria-label={[prefix, value, suffix].filter(Boolean).join(" ")}>
      {prefix ? <span className="roll-affix pre" aria-hidden="true">{nb(prefix)}</span> : null}
      {digits.map((ch, i) =>
        /\d/.test(ch) ? (
          <span key={i} className="roll-col" aria-hidden="true">
            <span className="roll-strip" style={{ "--i": phase === "armed" ? 0 : 10 + Number(ch), "--d": `${i * 0.12}s` } as React.CSSProperties}>
              {Array.from({ length: 20 }, (_, n) => <span key={n}>{n % 10}</span>)}
            </span>
          </span>
        ) : (
          <span key={i} aria-hidden="true">{ch}</span>
        ),
      )}
      {suffix ? <span className="roll-affix suf" aria-hidden="true">{nb(suffix)}</span> : null}
    </span>
  )
}
