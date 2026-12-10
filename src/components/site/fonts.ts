import { Archivo } from "next/font/google"
import localFont from "next/font/local"

/** Archivo com eixo de largura: expandida nos títulos, condensada nos números. */
export const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" })

/** gg sans, só para as réplicas do Discord. */
export const ggsans = localFont({
  variable: "--font-gg",
  display: "swap",
  src: [
    { path: "../discord/font/ggsans-Normal.ttf", weight: "400" },
    { path: "../discord/font/ggsans-Medium.ttf", weight: "500" },
    { path: "../discord/font/ggsans-SemiBold.ttf", weight: "600" },
    { path: "../discord/font/ggsans-Bold.ttf", weight: "700" },
  ],
})
