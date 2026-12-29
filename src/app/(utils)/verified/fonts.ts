import { JetBrains_Mono, Lora, Nunito } from "next/font/google"

// Sem preload: o navegador só baixa a fonte que a loja escolheu. A padrão (Archivo) já vem do layout.
const nunito = Nunito({ subsets: ["latin"], variable: "--font-verify-nunito", display: "swap", preload: false })
const lora = Lora({ subsets: ["latin"], variable: "--font-verify-lora", display: "swap", preload: false })
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-verify-jetbrains", display: "swap", preload: false })

export const verifyFonts = `${nunito.variable} ${lora.variable} ${jetbrains.variable}`

export const VERIFY_FONTS = {
  archivo: "var(--font-archivo)",
  nunito: "var(--font-verify-nunito)",
  lora: "var(--font-verify-lora)",
  jetbrains: "var(--font-verify-jetbrains)",
} as const
