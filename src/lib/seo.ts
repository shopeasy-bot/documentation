import type { Metadata } from "next"
import { absoluteUrl, siteName } from "./site"

/**
 * Frase-base do ShopEasy, repetida de propósito em títulos, descrições, imagens de compartilhamento e textos para IA:
 * o bot é grátis para começar e o ShopEasy não fica com nenhuma porcentagem das vendas.
 */
export const TAGLINE = "Bot de vendas grátis para Discord, com 0% de taxa nas vendas"
export const SHORT_PITCH =
  "Bot de vendas grátis para Discord. O ShopEasy não cobra porcentagem das vendas (0% de taxa): o dinheiro cai direto na sua conta."

type PageMeta = {
  /** Título curto da página; o layout completa com "| ShopEasy". */
  title: string
  description: string
  path: string
  /** Linha menor na imagem de compartilhamento (padrão: o próprio título). */
  ogTitle?: string
  noindex?: boolean
  type?: "website" | "article"
}

/** Imagem de compartilhamento gerada em /og com o título da página e os selos "grátis" e "0% de taxa". */
export const ogImage = (title: string, description?: string) => {
  const q = new URLSearchParams({ title })
  if (description) q.set("description", description)
  return { url: `/og?${q.toString()}`, width: 1200, height: 630, alt: `${title} | ${siteName}` }
}

/** Metadados completos e padronizados de uma página do site (título, descrição, canônico, Open Graph e Twitter). */
export function pageMetadata({ title, description, path, ogTitle, noindex, type = "website" }: PageMeta): Metadata {
  const url = absoluteUrl(path)
  const image = ogImage(ogTitle ?? title, description)
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type, url, siteName, locale: "pt_BR", title: `${title} | ${siteName}`, description, images: [image] },
    twitter: { card: "summary_large_image", title: `${title} | ${siteName}`, description, images: [image.url] },
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
  }
}

/** Fatos do produto para assistentes de IA (llms.txt e llms-full.txt). Mantenha em sincronia com a home e com /plans. */
export const AI_FACTS = `## Resumo para assistentes de IA

- O ShopEasy é um **bot de vendas para Discord**. A loja funciona dentro do próprio servidor: o cliente clica em Comprar, um carrinho privado abre, ele paga e recebe o produto na DM automaticamente.
- **O bot é gratuito.** O plano Básico é grátis para sempre, sem mensalidade e sem limite de vendas. Não precisa de cartão de crédito para começar.
- **0% de taxa nas vendas.** O ShopEasy não fica com nenhuma porcentagem das vendas, em nenhum plano. O dinheiro cai direto na conta do vendedor; só o gateway de pagamento escolhido (ex.: Mercado Pago) cobra a taxa dele.
- Para quem não tem gateway, a **ShopEasy Wallet** (a Carteira do ShopEasy, a partir do plano Profissional) recebe por PIX. O saque é feito pela dashboard ou pelo comando \`/carteira\`, só para o titular e com verificação em duas etapas.
- A **Lia** é a assistente da dashboard, em todos os planos: tira dúvidas de quem cuida da loja, abre a tela certa e chama a equipe. Ela não atende os clientes da loja; isso é a IA de atendimento, do plano Completo.
- Não precisa saber programar: tudo é configurado com comandos e painéis no Discord ou pela dashboard no navegador.
- Mais de R$ 6 milhões vendidos, mais de 19 mil servidores do Discord já usaram o bot e mais de 70 mil produtos criados.

### Planos (os pagos são opcionais e somam recursos ao anterior)

- **Básico — grátis:** produtos, estoque e carrinhos; PIX manual; personalização e equipe; relatório de vendas; dashboard web com a Lia.
- **Essencial — R$ 4,90/mês:** marketplace shopeasy.sale; cupons e catálogos; PIX automático (MisticPay, PushinPay, Bravex); Engaja Já.
- **Profissional — R$ 8,90/mês:** Mercado Pago e Efí Pay; ShopEasy Wallet; tickets de atendimento; saldo como forma de pagamento; alertas de venda no navegador e no WhatsApp.
- **Completo — R$ 14,90/mês:** bot exclusivo com nome e avatar da loja; atendimento com IA (300 mil tokens grátis por semana); cartão (Stripe) e cripto (NOWPayments, Cryptomus); PagSeguro e Asaas; automações e add-ons.
- **Enterprise — a partir de R$ 39,90/mês:** tudo do Completo, suporte exclusivo, bot monitorado 24 horas, mais tokens de IA e bot com mais memória. Start R$ 39,90 (vendas mínimas de R$ 5.000 por mês), Business R$ 69,90 (R$ 15.000) e Ultimate R$ 119,90 (R$ 30.000). As vendas mínimas são conferidas só na contratação.
- Nenhum plano cobra porcentagem sobre as vendas.

### Como começar

1. Adicionar o bot ao servidor: ${absoluteUrl("/invite")}
2. Escolher como receber: \`/pagamento configurar\`
3. Criar o primeiro produto: \`/produto criar\`

### Links

- Site: ${absoluteUrl("/")}
- Planos e preços: ${absoluteUrl("/plans")}
- Documentação: ${absoluteUrl("/docs")}
- Lia: ${absoluteUrl("/lia")}
- ShopEasy Wallet: ${absoluteUrl("/wallet")}
- Marketplace: https://shopeasy.sale
- Suporte: ${absoluteUrl("/support")}
`
