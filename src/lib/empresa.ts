import { empresa } from "../../empresa.config.mjs"

const PENDENTE = "(a preencher em empresa.config.mjs)"

/** Valor da empresa. No `next dev` um campo vazio vira aviso; no build ele nem chega aqui (scripts/conferir-empresa.mjs). */
export function dado(valor: string): string {
  if (valor.trim()) return valor.trim()
  if (process.env.NODE_ENV === "production") throw new Error("Campo vazio em empresa.config.mjs: rode `node scripts/conferir-empresa.mjs`.")
  return PENDENTE
}

/** "2026-01-31" → "31 de janeiro de 2026". */
export function dataPorExtenso(iso: string): string {
  if (!iso.trim()) return dado(iso)
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
}

export { empresa }
