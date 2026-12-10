import type { Metadata } from "next"
import { HomeSections } from "@/components/home/home-sections"

const title = "ShopEasy: sua loja no Discord, vendendo no automático"
const description =
  "Bot de vendas para Discord: pagamento por PIX, cartão ou cripto, entrega automática na DM, atendimento com IA, dashboard e marketplace. 0% de comissão do ShopEasy. Comece grátis."

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, url: process.env.NEXT_PUBLIC_SITE_URL },
  twitter: { title, description },
}

export default function HomePage() {
  return (
    <main>
      <HomeSections />
    </main>
  )
}
