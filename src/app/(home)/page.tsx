import Image from "next/image"
import Link from "next/link"
import type { Metadata } from "next"
import type { ReactNode } from "react"
import { Accordion, Accordions } from "fumadocs-ui/components/accordion"
import { cn } from "@/lib/cn"
import { ggsans } from "@/components/discord/font"
import { display } from "@/components/home/fonts"
import { HeroSale } from "@/components/home/hero-sale"
import { ServerRail } from "@/components/home/server-rail"
import { SlashExplorer } from "@/components/home/slash-explorer"
import { CommissionCalculator, GatewayTable } from "@/components/home/payments"
import { getShowcase, MARKETPLACE_URL } from "@/lib/showcase"
import { PLAN_FEATURES, PLANS } from "@/lib/shopeasy-data"
import { DISCORD_SUPPORT_URL } from "@/lib/contacts"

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

/** O que cada plano acrescenta em relação ao anterior (os três primeiros itens). */
const PLAN_ADDS = Object.fromEntries(
  PLANS.map((p) => [p.id, PLAN_FEATURES.filter((f) => f.minPlan === p.id && !f.values).slice(0, 3).map((f) => f.label)]),
)

const STEPS = [
  { title: "Adicione o bot", text: "Convide o ShopEasy para o servidor. Você precisa ser administrador." },
  { title: "Diga como quer receber", text: "Em /pagamento configurar, escolha o PIX Manual, a Bravex Pay ou outro gateway." },
  { title: "Publique o primeiro produto", text: "Use /produto criar, coloque o estoque e envie para o canal da loja." },
]

const FAQS = [
  {
    q: "O ShopEasy cobra comissão sobre as vendas?",
    a: "Não, em nenhum plano. Só o gateway que você conectar cobra a taxa dele, e o dinheiro cai direto na sua conta.",
  },
  {
    q: "Preciso saber programar?",
    a: "Não. Tudo é configurado por comandos e menus no próprio Discord, ou pela dashboard no navegador.",
  },
  {
    q: "Como o cliente recebe o produto?",
    a: "Com entrega automática, o bot envia a chave, a conta, o link ou o arquivo assim que o pagamento é aprovado, no privado ou no carrinho. Produtos sob encomenda podem ser entregues à mão.",
  },
  {
    q: "Quais formas de pagamento posso aceitar?",
    a: "PIX (PIX Manual, Bravex Pay, Carteira ShopEasy, Mercado Pago, EFI Pay, PagSeguro e Asaas), cartão pela Stripe, criptomoedas pela NowPayments e saldo da loja. Cada gateway tem um plano mínimo.",
  },
  {
    q: "Posso usar um bot com o nome da minha loja?",
    a: "Sim. A partir do Essencial, o ShopEasy usa o nome e o avatar que você escolher no seu servidor. No Completo, você tem um bot exclusivo, só seu.",
  },
  {
    q: "O que é o marketplace?",
    a: "Uma vitrine na web com produtos das lojas ShopEasy. Quem encontra o produto lá entra no seu servidor para comprar. Lojas do plano Completo podem publicar.",
  },
]

function SectionHead({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <header className="mb-12 max-w-2xl">
      <h2 className={cn(display.className, "text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl")}>{title}</h2>
      {children && <p className="mt-4 text-lg leading-relaxed text-neutral-400">{children}</p>}
    </header>
  )
}

export default async function HomePage() {
  const showcase = await getShowcase()
  const heroStores = showcase.stores.filter((s) => s.iconUrl).slice(0, 4)

  return (
    <main className={cn(ggsans.className, "relative z-10 flex flex-1 flex-col text-left")}>
      {/* Topo: a venda acontecendo */}
      <section className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 pb-24 pt-16 sm:px-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16 lg:pt-24">
        <div>
          <h1 className={cn(display.className, "text-5xl font-extrabold leading-[0.98] tracking-[-0.03em] text-white sm:text-6xl lg:text-[4.4rem]")}>
            Seu servidor do Discord vira uma loja que vende sozinha.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-neutral-300">
            O ShopEasy mostra o produto, abre o carrinho, cobra no PIX e entrega na hora, até de madrugada. Grátis para começar e sem
            comissão sobre as vendas.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link
              href="/invite"
              target="_blank"
              className="rounded-lg bg-emerald-500 px-6 py-3.5 font-semibold text-neutral-950 transition-colors hover:bg-emerald-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
            >
              Adicionar ao Discord
            </Link>
            <Link href="/docs/primeiros-passos" className="font-medium text-neutral-200 underline decoration-neutral-600 underline-offset-4 hover:decoration-white">
              Ver como configurar
            </Link>
          </div>
          <div className="mt-10 flex items-center gap-3 text-sm text-neutral-400">
            {heroStores.length > 0 && (
              <span className="flex -space-x-2">
                {heroStores.map((s) => (
                  <Image key={s.guildId} src={s.iconUrl!} alt="" width={32} height={32} className="size-8 rounded-full object-cover ring-2 ring-fd-background" />
                ))}
              </span>
            )}
            <span>
              Mais de 5.000 servidores já vendem com o ShopEasy.{" "}
              <Link href="/v4" className="text-neutral-200 underline underline-offset-4 hover:text-white">
                O ShopEasy v4 chega em novembro.
              </Link>
            </span>
          </div>
        </div>
        <HeroSale />
      </section>

      {/* Quem vende */}
      <section id="quem-vende" className="scroll-mt-24 border-t border-white/5">
        <div className="mx-auto w-full max-w-6xl px-4 py-24 sm:px-6">
          <SectionHead title="Quem vende com o ShopEasy">
            Lojas de jogos, artistas, cursos, comunidades. Se é digital e cabe no Discord, dá para vender.
            {showcase.stores.length > 0 ? " Estas lojas estão no marketplace agora:" : null}
          </SectionHead>
          {showcase.stores.length + showcase.listings.length > 0 ? (
            <ServerRail data={showcase} />
          ) : (
            <a href={MARKETPLACE_URL} target="_blank" rel="noopener" className="text-emerald-400 underline underline-offset-4">
              Ver as lojas no marketplace
            </a>
          )}
        </div>
      </section>

      {/* Comandos */}
      <section className="border-t border-white/5">
        <div className="mx-auto w-full max-w-6xl px-4 py-24 sm:px-6">
          <SectionHead title="Tudo começa com uma barra">
            Os comandos do ShopEasy aparecem no menu / do seu servidor. Escolha um para ver o que o bot responde.
          </SectionHead>
          <SlashExplorer />
        </div>
      </section>

      {/* Pagamentos */}
      <section className="border-t border-white/5">
        <div className="mx-auto w-full max-w-6xl px-4 py-24 sm:px-6">
          <SectionHead title="Receba no PIX. A comissão é zero.">
            O ShopEasy não fica com parte das suas vendas. Você escolhe o gateway, e o dinheiro cai direto na sua conta.
          </SectionHead>
          <div className="grid gap-16 lg:grid-cols-2">
            <CommissionCalculator />
            <GatewayTable />
          </div>
        </div>
      </section>

      {/* Planos */}
      <section className="border-t border-white/5">
        <div className="mx-auto w-full max-w-6xl px-4 py-24 sm:px-6">
          <SectionHead title="Comece grátis. Pague só se precisar de mais." />
          <div className="grid overflow-hidden rounded-xl ring-1 ring-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {PLANS.map((plan, i) => {
              const featured = plan.id === "professional"
              return (
                <div
                  key={plan.id}
                  className={cn(
                    "flex flex-col p-6",
                    i > 0 && "border-t border-white/10 sm:border-t-0",
                    i % 2 === 1 && "sm:border-l sm:border-white/10",
                    i >= 2 && "sm:border-t sm:border-white/10 lg:border-t-0",
                    i === 2 && "lg:border-l lg:border-white/10",
                    featured && "bg-emerald-500/[0.08]",
                  )}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-lg font-semibold text-white">{plan.name}</h3>
                    {featured && <span className="text-xs text-emerald-400">Mais escolhido</span>}
                  </div>
                  <p className={cn(display.className, "mt-3 text-3xl font-bold text-white")}>{plan.price}</p>
                  <p className="mt-1 text-sm text-neutral-400">{plan.tagline}</p>
                  <ul className="mt-6 flex flex-col gap-2 text-sm text-neutral-300">
                    {i > 0 && <li className="text-neutral-500">Tudo do {PLANS[i - 1].name}, e:</li>}
                    {PLAN_ADDS[plan.id].map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
          <Link href="/plans" className="mt-6 inline-block text-emerald-400 underline underline-offset-4 hover:text-emerald-300">
            Comparar todos os recursos dos planos
          </Link>
        </div>
      </section>

      {/* Perguntas */}
      <section className="border-t border-white/5">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-24 sm:px-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div>
            <h2 className={cn(display.className, "text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl")}>Perguntas frequentes</h2>
            <p className="mt-4 text-neutral-400">
              Não achou a resposta?{" "}
              <a href={DISCORD_SUPPORT_URL} target="_blank" rel="noopener" className="text-neutral-200 underline underline-offset-4 hover:text-white">
                Fale com o suporte no Discord
              </a>
              .
            </p>
          </div>
          <Accordions type="single" className="border-white/10 bg-transparent">
            {FAQS.map((f) => (
              <Accordion key={f.q} title={f.q} id={f.q}>
                {f.a}
              </Accordion>
            ))}
          </Accordions>
        </div>
      </section>

      {/* Fechamento */}
      <section className="border-t border-white/5">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 py-24 sm:px-6 lg:grid-cols-2">
          <div>
            <h2 className={cn(display.className, "text-5xl font-extrabold leading-[0.98] tracking-[-0.03em] text-white sm:text-6xl")}>
              A primeira venda pode sair hoje.
            </h2>
            <Link
              href="/invite"
              target="_blank"
              className="mt-9 inline-block rounded-lg bg-emerald-500 px-6 py-3.5 font-semibold text-neutral-950 transition-colors hover:bg-emerald-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
            >
              Adicionar ao Discord
            </Link>
          </div>
          <ol className="flex flex-col">
            {STEPS.map((s, i) => (
              <li key={s.title} className="flex gap-5 border-t border-white/10 py-5 first:border-t-0 first:pt-0">
                <span className={cn(display.className, "text-2xl font-bold text-emerald-400 tabular-nums")}>{i + 1}</span>
                <div>
                  <h3 className="font-semibold text-white">{s.title}</h3>
                  <p className="mt-1 text-neutral-400">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </main>
  )
}
