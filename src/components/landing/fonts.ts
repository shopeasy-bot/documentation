import { Inter, Outfit } from "next/font/google"

/** Títulos da landing: geométrica, larga e pesada, como na referência. */
export const display = Outfit({ subsets: ["latin"], weight: ["500", "600", "700", "800"], display: "swap" })

export const body = Inter({ subsets: ["latin"], display: "swap" })
