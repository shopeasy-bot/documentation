import { Bricolage_Grotesque } from "next/font/google"

/** Títulos da home. O corpo usa gg sans (a fonte do Discord), em src/components/discord/font.ts. */
export const display = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "700", "800"],
  display: "swap",
})
