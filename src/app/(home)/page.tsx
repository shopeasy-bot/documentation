import { GridDecoration } from "@/components/decoration/Grid"
import { FlareDecoration } from "@/components/decoration/Flare"
import { cn } from "@/lib/cn"
import { JetBrains_Mono, Poppins } from "next/font/google"
import Image from "next/image"
import Link from "next/link"
import type { ReactNode } from "react"
import {
  FiCheck,
  FiFileText,
  FiGlobe,
  FiLayout,
  FiPercent,
  FiSettings,
  FiBell,
  FiShield,
  FiTrendingUp,
  FiUsers,
  FiZap,
} from "react-icons/fi"
import AnimatedShinyText from "@/components/ui/animaty-text"
import { FaPlus } from "react-icons/fa"
import { FaCreditCard, FaDiscord, FaArrowRight, FaRobot } from "react-icons/fa6"
import { Accordion, Accordions } from "fumadocs-ui/components/accordion"
import type { Metadata } from "next"
import { FeatureExplorer } from "@/components/home/feature-explorer"
import { PaymentExplorer } from "@/components/home/payment-explorer"
import { SavingsCalculator } from "@/components/home/savings-calculator"
import { StoreShowcase } from "@/components/home/store-showcase"
import { getShowcase } from "@/lib/showcase"
import { PLANS } from "@/lib/shopeasy-data"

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

// A vitrine de lojas vem da API do marketplace; a página é refeita a cada 10 minutos.
export const revalidate = 600

const poppins = Poppins({ subsets: ["latin"], weight: "500" })
const jetbrains = JetBrains_Mono({ subsets: ["latin"], weight: "500" })

const stats = [
  { icon: <FiUsers className="w-5 h-5" />, value: "+5.000", label: "Lojas ativas no Discord" },
  { icon: <FiTrendingUp className="w-5 h-5" />, value: "+500K", label: "Vendas processadas" },
  { icon: <FiPercent className="w-5 h-5" />, value: "0%", label: "Taxa de comissão" },
  { icon: <FaCreditCard className="w-5 h-5" />, value: "10", label: "Formas de receber" },
]

const extras: { icon: ReactNode; title: string; description: string; href: string }[] = [
  { icon: <FiLayout />, title: "Dashboard web", description: "Gerencie produtos, vendas e configurações pelo navegador.", href: "/docs" },
  { icon: <FiBell />, title: "Avisos de cada venda", description: "Canal privado de notificações e log de cada venda para a equipe.", href: "/docs/configs/channels" },
  { icon: <FaRobot />, title: "Bot exclusivo", description: "Seu próprio bot, com nome, avatar e status da sua marca.", href: "/bot-exclusivo" },
  { icon: <FiGlobe />, title: "Marketplace", description: "Seus produtos em uma vitrine pública fora do Discord.", href: "#quem-vende" },
  { icon: <FiShield />, title: "Permissões da equipe", description: "Defina o que cada cargo da staff pode fazer na loja.", href: "/docs/configs/perms" },
  { icon: <FiSettings />, title: "Personalização", description: "Cor da loja, card de produto e card de ticket com a sua cara.", href: "/docs/configs/customization" },
]

const steps = [
  {
    number: "01",
    icon: <FaDiscord className="w-5 h-5" />,
    title: "Adicione o bot",
    description: "Convide o ShopEasy para o seu servidor com apenas um clique.",
    detail: "Precisa ser administrador do servidor.",
  },
  {
    number: "02",
    icon: <FiSettings className="w-5 h-5" />,
    title: "Configure sua loja",
    description: "Use /configuracoes e /pagamento para definir canais, carrinho e como você recebe.",
    detail: "Ou deixe a IA criar os canais para você.",
  },
  {
    number: "03",
    icon: <FiZap className="w-5 h-5" />,
    title: "Publique e venda",
    description: "Crie o produto com /produto criar, publique no canal e receba os pedidos sozinho.",
    detail: "Entrega automática 24 horas por dia.",
  },
]

const faqs = [
  {
    question: "Como começo a vender com o ShopEasy?",
    answer: "Basta adicionar o bot ao seu servidor do Discord e seguir o passo a passo de configuração pelos próprios comandos. Em poucos minutos sua loja já está no ar.",
  },
  {
    question: "O ShopEasy cobra comissão sobre as vendas?",
    answer: "Não. O plano Básico é 100% gratuito e nenhum plano cobra comissão sobre o que você vende. Só o gateway de pagamento que você conectar cobra a taxa dele, e o dinheiro cai direto na sua conta.",
  },
  {
    question: "Quais formas de pagamento meus clientes podem usar?",
    answer: "PIX (PIX Manual, Bravex Pay, Carteira ShopEasy, Mercado Pago, EFI Pay, PagSeguro e Asaas), cartão pela Stripe, criptomoedas pela NowPayments e saldo da loja. Cada gateway tem um plano mínimo.",
  },
  {
    question: "Preciso saber programar para configurar minha loja?",
    answer: "Não. Produtos, preços, cupons, estoque e pagamentos são configurados por comandos e menus direto no Discord, ou pela dashboard web.",
  },
  {
    question: "Posso personalizar a aparência da minha loja?",
    answer: "Sim! A partir do Essencial você personaliza cor, card de produto e card de ticket, além do nome e avatar do bot no servidor. No Completo, você tem um bot 100% exclusivo com a identidade da sua marca.",
  },
  {
    question: "O que é o marketplace do ShopEasy?",
    answer: "É uma vitrine pública na web com produtos das lojas ShopEasy. O visitante encontra o produto e entra no seu servidor para comprar. Lojas do plano Completo podem publicar.",
  },
  {
    question: "Como meu cliente recebe o produto?",
    answer: "Com entrega automática, o bot envia o item (chave, conta, link ou arquivo) assim que o pagamento é aprovado, no privado ou no carrinho. Também dá para entregar manualmente produtos personalizados.",
  },
]

function SectionTitle({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <div className="text-center mb-12">
      <span className={`${jetbrains.className} text-xs uppercase tracking-widest text-emerald-500 dark:text-emerald-400`}>
        {eyebrow}
      </span>
      <h2 className={`${poppins.className} mt-2 text-2xl lg:text-4xl text-neutral-800 dark:text-neutral-100`}>{title}</h2>
      <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-500 max-w-xl mx-auto">{description}</p>
    </div>
  )
}

export default async function HomePage() {
  const showcase = await getShowcase()
  const heroStores = showcase.stores.filter((s) => s.iconUrl).slice(0, 5)

  return (
    <main className="relative flex flex-1 flex-col z-10 items-center text-center gap-28 px-4 pb-24">
      {/* HERO */}
      <section className="relative flex flex-col items-center justify-center text-center gap-14 min-h-[80vh] w-full">
        <FlareDecoration />

        <div className="flex flex-col md:flex-row justify-center items-center gap-4">
          <div className="relative">
            <div className="absolute inset-0 bg-emerald-500/20 rounded-full blur-xl"></div>
            <Image src={"/shopeasy.svg"} alt="logo" width={124} height={124} className="relative z-10" priority />
          </div>
          <div className="flex flex-col items-center md:items-start gap-3">
            <h1
              className={`${poppins.className} text-4xl lg:text-7xl uppercase bg-gradient-to-r
                dark:from-white from-black dark:to-neutral-400 to-neutral-500 bg-clip-text text-transparent
                tracking-tight leading-none
              `}
            >
              SHOPEASY
            </h1>

            <Link
              href="/v4"
              className={`${jetbrains.className} group flex items-center gap-2.5 px-4 py-1.5 rounded-full
                border border-neutral-200/30 dark:border-neutral-700/50
                bg-neutral-100/5 dark:bg-neutral-900/30
                backdrop-blur-sm
                hover:border-emerald-500/40 dark:hover:border-emerald-500/40
                hover:bg-emerald-500/5
                transition-all duration-300 ease-out
                text-neutral-500 dark:text-neutral-400
                text-xs tracking-wide
              `}
            >
              <FiZap className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
              <span className="relative h-4 overflow-hidden flex items-center">
                <span className="inline-block transition-transform duration-300 group-hover:-translate-y-full">
                  ShopEasy v4 chega em novembro
                </span>
                <span className="absolute inset-0 inline-block translate-y-full transition-transform duration-300 group-hover:translate-y-0 text-emerald-500 dark:text-emerald-400">
                  ver o que vem →
                </span>
              </span>
            </Link>
          </div>
        </div>

        <div className="max-w-4xl">
          <p className="text-lg lg:text-2xl font-light text-neutral-600 dark:text-neutral-300 leading-relaxed">
            Automatize suas vendas no Discord com o{" "}
            <span className="font-bold bg-gradient-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent">
              ShopEasy
            </span>
            <br />
            <span className="text-base lg:text-xl text-neutral-500 dark:text-neutral-400">
              Produtos, carrinho, PIX e entrega automática em um bot gratuito e sem comissão. Configure em minutos, venda em segundos.
            </span>
          </p>
        </div>

        <div className="flex flex-col items-center gap-8">
          <div className="flex flex-col lg:flex-row gap-6 items-center lg:items-start">
            <Link
              href="/invite"
              target="_blank"
              className={`${jetbrains.className} group relative inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full overflow-hidden bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-medium shadow-lg transition-all hover:shadow-emerald-500/25 hover:shadow-2xl active:opacity-90 hover:scale-105 duration-300`}
            >
              <div className="absolute inset-0 bg-[linear-gradient(110deg,rgba(255,255,255,0.3),rgba(255,255,255,0))] group-hover:translate-x-full duration-500" />
              <FaPlus className="w-4 h-4" />
              Adicionar ao Discord
              <FaArrowRight className="w-3.5 h-3.5 flex-shrink-0 transition-transform group-hover:translate-x-1" />
            </Link>

            <div
              className={`${jetbrains.className} group rounded-full border border-neutral-200/20 bg-neutral-100/10 backdrop-blur-sm text-base transition-all ease-in hover:cursor-pointer hover:bg-neutral-100/20 dark:border-neutral-800/50 dark:bg-neutral-900/50 dark:hover:bg-neutral-800/50 hover:scale-105 duration-300`}
            >
              <AnimatedShinyText className="flex items-center justify-center px-8 py-4 transition ease-out hover:text-neutral-600 hover:duration-300 hover:dark:text-neutral-400 text-neutral-700 dark:text-slate-50">
                <Link href="/docs" className="flex items-center gap-3">
                  <FiFileText className="w-5 h-5 opacity-90" />
                  Documentação
                  <FaArrowRight className="w-3.5 h-3.5 flex-shrink-0 transition-transform group-hover:translate-x-1" />
                </Link>
              </AnimatedShinyText>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-neutral-500 dark:text-neutral-400">
            {heroStores.length > 0 && (
              <a href="#quem-vende" className="flex items-center gap-2 hover:text-emerald-500">
                <span className="flex -space-x-2">
                  {heroStores.map((s) => (
                    <Image
                      key={s.guildId}
                      src={s.iconUrl!}
                      alt=""
                      width={28}
                      height={28}
                      className="size-7 rounded-full border-2 border-white object-cover dark:border-neutral-950"
                    />
                  ))}
                </span>
                Lojas reais vendendo agora
              </a>
            )}
            {["Grátis para começar", "Sem comissão", "Sem cartão de crédito"].map((t) => (
              <span key={t} className="flex items-center gap-1.5">
                <FiCheck className="size-3.5 text-emerald-500" /> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="w-full max-w-5xl grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col items-center gap-2 p-6 rounded-2xl border border-neutral-200/10 dark:border-neutral-800/50 bg-neutral-100/5 dark:bg-neutral-900/20 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/20 hover:bg-emerald-500/5"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-1">
              {stat.icon}
            </div>
            <span
              className={`${jetbrains.className} text-3xl lg:text-4xl font-bold bg-gradient-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent`}
            >
              {stat.value}
            </span>
            <span className="text-xs lg:text-sm text-neutral-500 dark:text-neutral-400 text-center">{stat.label}</span>
          </div>
        ))}
      </section>

      {/* QUEM VENDE */}
      <section id="quem-vende" className="w-full max-w-6xl scroll-mt-24">
        <SectionTitle
          eyebrow="Quem vende com ShopEasy"
          title="Lojas reais, vendendo todos os dias"
          description="Servidores de todos os tamanhos usam o ShopEasy para vender produtos digitais. Clique em uma loja para ver a vitrine dela."
        />
        <StoreShowcase data={showcase} />
      </section>

      {/* FEATURES */}
      <section className="w-full max-w-6xl">
        <SectionTitle
          eyebrow="Recursos"
          title="Veja o bot funcionando"
          description="Passe o mouse ou toque em um recurso para ver como ele aparece no seu servidor."
        />
        <FeatureExplorer />

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {extras.map((e) => (
            <Link
              key={e.title}
              href={e.href}
              className="group flex items-start gap-4 p-5 rounded-2xl border border-neutral-200/10 dark:border-neutral-800/50 bg-neutral-100/5 dark:bg-neutral-900/20 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-500/20 hover:bg-emerald-500/5"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 transition-colors group-hover:bg-emerald-500/20">
                {e.icon}
              </span>
              <span>
                <span className={`${poppins.className} block text-sm font-semibold text-neutral-800 dark:text-neutral-100`}>{e.title}</span>
                <span className="text-xs leading-relaxed text-neutral-500 dark:text-neutral-400">{e.description}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* PAYMENT METHODS */}
      <section className="w-full max-w-5xl">
        <SectionTitle
          eyebrow="Pagamentos"
          title="Receba do jeito que preferir"
          description="PIX, cartão, cripto e saldo da loja. Toque em um gateway para ver a taxa e o plano necessário."
        />
        <PaymentExplorer />
      </section>

      {/* CALCULADORA */}
      <section className="w-full max-w-5xl">
        <SectionTitle
          eyebrow="0% de comissão"
          title="Quanto fica no seu bolso"
          description="Compare o ShopEasy com plataformas que cobram uma porcentagem de cada venda."
        />
        <SavingsCalculator />
      </section>

      {/* HOW IT WORKS */}
      <section className="w-full max-w-5xl">
        <SectionTitle eyebrow="Como funciona" title="Comece a vender em 3 passos" description="Do convite ao primeiro pedido em poucos minutos" />

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="pointer-events-none absolute left-[16%] right-[16%] top-[3.25rem] hidden h-px bg-gradient-to-r from-emerald-500/0 via-emerald-500/40 to-emerald-500/0 md:block" />
          {steps.map((step) => (
            <div
              key={step.number}
              className="group relative flex flex-col gap-4 p-8 rounded-2xl border border-neutral-200/10 dark:border-neutral-800/50 bg-neutral-100/5 dark:bg-neutral-900/20 backdrop-blur-sm text-left overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/25"
            >
              <span className={`${jetbrains.className} absolute top-4 right-6 text-5xl font-bold text-emerald-500/10 transition-colors group-hover:text-emerald-500/20`}>
                {step.number}
              </span>
              <div className="relative z-10 w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                {step.icon}
              </div>
              <h3 className={`${poppins.className} relative z-10 text-lg font-semibold text-neutral-800 dark:text-neutral-100`}>{step.title}</h3>
              <p className="relative z-10 text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">{step.description}</p>
              <p className="relative z-10 flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400">
                <FiCheck className="size-3.5" /> {step.detail}
              </p>
            </div>
          ))}
        </div>
        <Link href="/docs/primeiros-passos" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-emerald-600 hover:underline dark:text-emerald-400">
          Guia de primeiros passos <FaArrowRight className="size-3" />
        </Link>
      </section>

      {/* PLANOS */}
      <section className="w-full max-w-5xl">
        <SectionTitle eyebrow="Planos" title="Comece grátis, cresça quando quiser" description="Nenhum plano cobra comissão. Você paga só pelos recursos extras." />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {PLANS.map((plan) => {
            const popular = plan.id === "professional"
            return (
              <Link
                key={plan.id}
                href="/plans"
                className={cn(
                  "group relative flex flex-col gap-2 rounded-2xl border p-5 text-left transition-all duration-300 hover:-translate-y-1",
                  popular
                    ? "border-emerald-500/40 bg-emerald-500/[0.07] shadow-lg shadow-emerald-500/10"
                    : "border-neutral-200/10 dark:border-neutral-800/50 bg-neutral-100/5 dark:bg-neutral-900/20 hover:border-emerald-500/20",
                )}
              >
                {popular && (
                  <span className="absolute -top-2.5 left-4 rounded-full bg-emerald-500 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">
                    Mais escolhido
                  </span>
                )}
                <span className="text-sm font-semibold text-neutral-800 dark:text-neutral-100">{plan.name}</span>
                <span className={`${jetbrains.className} text-xl font-bold text-neutral-900 dark:text-white`}>{plan.price}</span>
                <span className="text-xs text-neutral-500 dark:text-neutral-400">{plan.tagline}</span>
                <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-emerald-600 opacity-80 transition-opacity group-hover:opacity-100 dark:text-emerald-400">
                  Ver detalhes <FaArrowRight className="size-2.5" />
                </span>
              </Link>
            )
          })}
        </div>
      </section>

      {/* FAQ */}
      <section className="w-full max-w-3xl">
        <SectionTitle eyebrow="Dúvidas" title="Perguntas frequentes" description="Tudo o que você precisa saber antes de começar" />
        <Accordions type="single" className="text-left">
          {faqs.map((faq) => (
            <Accordion key={faq.question} title={faq.question} id={faq.question}>
              {faq.answer}
            </Accordion>
          ))}
        </Accordions>
      </section>

      {/* CTA */}
      <section className="w-full max-w-2xl">
        <div className="relative flex flex-col items-center text-center gap-6 p-10 rounded-3xl border border-emerald-500/30 bg-emerald-500/10 shadow-2xl shadow-emerald-500/10 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.08),transparent_70%)]" />

          <div className="relative z-10 flex flex-col items-center gap-4">
            <h3 className={`${poppins.className} text-xl lg:text-2xl font-semibold text-neutral-900 dark:text-neutral-100`}>
              Pronto para vender no Discord?
            </h3>
            <p className={`${poppins.className} text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed max-w-md`}>
              Adicione o ShopEasy ao seu servidor agora mesmo e comece a vender de forma gratuita, sem taxas e sem complicação.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 mt-2">
              <Link
                href="/invite"
                target="_blank"
                className={`${jetbrains.className} group relative inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full overflow-hidden bg-gradient-to-r from-emerald-600 via-emerald-700 to-green-700 text-white text-sm font-medium shadow-lg hover:shadow-emerald-500/30 hover:shadow-xl hover:scale-105 transition-all duration-300`}
              >
                <div className="absolute inset-0 bg-[linear-gradient(110deg,rgba(255,255,255,0.4),rgba(255,255,255,0))] group-hover:translate-x-full duration-700" />
                <FaPlus className="w-4 h-4 relative z-10" />
                <span className="relative z-10">Adicionar ao Discord</span>
              </Link>

              <Link
                href="/plans"
                className={`${jetbrains.className} group inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full border border-neutral-200/20 dark:border-neutral-800/50 bg-neutral-100/10 backdrop-blur-sm text-sm text-neutral-700 dark:text-slate-50 hover:bg-neutral-100/20 dark:hover:bg-neutral-800/50 hover:scale-105 transition-all duration-300`}
              >
                Ver planos
                <FaArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <GridDecoration
        width={60}
        height={60}
        className={cn("[mask-image:linear-gradient(-160deg,white,transparent,transparent)] opacity-30")}
      />
    </main>
  )
}
