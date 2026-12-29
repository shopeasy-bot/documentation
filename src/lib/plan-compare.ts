/**
 * Tabela "Comparação de recursos" da página /plans.
 * Níveis conferidos em api/src/lib/planFeatures.ts (PLAN_GATES), paymentProviders.ts (GATEWAYS)
 * e api/src/lib/ai/tokens.ts (AI_WEEKLY_TOKENS). Ordem das colunas: Básico, Essencial, Profissional, Completo.
 */
export type CompareValue = boolean | string

export type CompareRow = { label: string; hint?: string; values: [CompareValue, CompareValue, CompareValue, CompareValue] }
export type CompareGroup = { title: string; icon: "store" | "wallet" | "headset" | "bot"; rows: CompareRow[] }

/** Disponível a partir do plano `min` (1 = Básico ... 4 = Completo). */
function from(min: 1 | 2 | 3 | 4, label: string, hint?: string): CompareRow {
  return { label, hint, values: [1, 2, 3, 4].map((lvl) => lvl >= min) as CompareRow["values"] }
}

export const COMPARE: CompareGroup[] = [
  {
    title: "Loja e vendas",
    icon: "store",
    rows: [
      { label: "Comissão do ShopEasy sobre as vendas", values: ["0%", "0%", "0%", "0%"] },
      from(1, "Vendas ilimitadas"),
      from(1, "Produtos, estoque e carrinhos"),
      from(1, "Entrega automática do produto"),
      from(1, "Personalização da loja"),
      from(1, "Equipe e permissões"),
      from(1, "Relatório de vendas e dashboard web"),
      from(2, "Cupons de desconto"),
      from(2, "Catálogos"),
      from(2, "Loja no marketplace shopeasy.sale", "Seus produtos aparecem para compradores de fora do seu servidor."),
      from(2, "Engaja Já"),
    ],
  },
  {
    title: "Pagamentos",
    icon: "wallet",
    rows: [
      from(1, "PIX manual"),
      from(2, "PIX automático (MisticPay, PushinPay, Bravex)"),
      from(3, "Mercado Pago e Efí Pay"),
      from(3, "ShopEasy Wallet", "Receba por PIX em um saldo só e saque para a sua conta."),
      from(3, "Saldo da loja como forma de pagamento"),
      from(4, "PagSeguro e Asaas"),
      from(4, "Cartão de crédito (Stripe)"),
      from(4, "Cripto (NowPayments, Cryptomus)"),
    ],
  },
  {
    title: "Atendimento e alertas",
    icon: "headset",
    rows: [
      from(1, "Lia, a assistente da dashboard"),
      from(3, "Tickets de atendimento"),
      from(3, "Alerta de venda no navegador"),
      from(3, "Alerta de venda no WhatsApp"),
      from(4, "Atendimento com IA", "A IA responde os clientes no seu bot exclusivo, com base no que você ensinar a ela."),
      { label: "Tokens de IA grátis", hint: "A cota renova toda segunda-feira e não acumula. Dá para comprar pacotes extras.", values: [false, false, false, "300 mil/semana"] },
    ],
  },
  {
    title: "Bot",
    icon: "bot",
    rows: [
      from(1, "Bot ShopEasy no seu servidor"),
      from(4, "Bot exclusivo com nome e avatar seus"),
      from(4, "Status, descrição e atividade do bot"),
      from(4, "Automações e add-ons"),
    ],
  },
]
