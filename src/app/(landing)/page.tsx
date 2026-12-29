import type { Metadata } from "next"
import { HomeSections } from "@/components/home/home-sections"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({ title: "Bot de vendas grátis para Discord, com 0% de taxa", ogTitle: "Sua loja no Discord, vendendo no automático", description: "Venda no seu servidor do Discord com pagamento, entrega na DM e atendimento com IA. O bot é grátis e o ShopEasy não fica com nenhuma porcentagem das vendas.", path: "/" })

export default function HomePage() {
  return (
    <main>
      <HomeSections />
    </main>
  )
}
