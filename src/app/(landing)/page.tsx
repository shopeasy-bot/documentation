import type { Metadata } from "next"
import { Hero, PaymentStrip, Stats } from "@/components/landing/hero"
import { Partner } from "@/components/landing/partner"
import { Features } from "@/components/landing/features"
import { Dashboard } from "@/components/landing/dashboard"
import { Compare, FinalCta, Niches, Steps } from "@/components/landing/sections"
import { Faq } from "@/components/landing/faq"
import { getShowcase } from "@/lib/showcase"

export const metadata: Metadata = {
  title: "ShopEasy - Bot de Vendas Gratuito para Discord",
  description: "Crie sua loja virtual no Discord em minutos. Bot de vendas gratuito, sem taxas, com suporte a PIX, cartão e criptomoedas.",
  openGraph: {
    title: "ShopEasy - Bot de Vendas Gratuito para Discord",
    description: "Crie sua loja virtual no Discord em minutos. Bot de vendas gratuito, sem taxas, com suporte a PIX, cartão e criptomoedas.",
    url: process.env.NEXT_PUBLIC_SITE_URL,
  },
  twitter: {
    title: "ShopEasy - Bot de Vendas Gratuito para Discord",
    description: "Crie sua loja virtual no Discord em minutos. Bot de vendas gratuito, sem taxas, com suporte a PIX, cartão e criptomoedas.",
  },
}

// As lojas do marketplace (abaixo do parceiro) são atualizadas a cada 10 minutos.
export const revalidate = 600

export default async function HomePage() {
  const { stores } = await getShowcase()
  return (
    <main>
      <Hero />
      <Stats />
      <PaymentStrip />
      <Partner stores={stores} />
      <Features />
      <Dashboard />
      <Niches />
      <Compare />
      <Steps />
      <Faq />
      <FinalCta />
    </main>
  )
}
