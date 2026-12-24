/** O que cada plano soma ao anterior (conferido em api/src/lib/planFeatures.ts e paymentProviders.ts). */
export const LADDER: Record<string, { for: string; plus?: string; items: string[] }> = {
  "Básico": {
    for: "Para abrir a loja hoje e fazer as primeiras vendas.",
    items: ["Produtos, estoque e carrinhos", "PIX manual", "Personalização e equipe", "Relatório de vendas", "Dashboard web com a Lia"],
  },
  Essencial: {
    for: "Para quem quer vender fora do próprio servidor.",
    plus: "Tudo do Básico, mais:",
    items: ["Marketplace shopeasy.sale", "Cupons e catálogos", "PIX automático (MisticPay, PushinPay, Bravex)", "Engaja Já"],
  },
  Profissional: {
    for: "Para lojas com equipe e volume diário.",
    plus: "Tudo do Essencial, mais:",
    items: ["Mercado Pago e Efí", "ShopEasy Wallet com saque por PIX", "Tickets de atendimento", "Saldo como forma de pagamento", "Alertas de venda no navegador e no WhatsApp"],
  },
  Completo: {
    for: "Para ter um bot só seu, com IA atendendo os clientes.",
    plus: "Tudo do Profissional, mais:",
    items: ["Bot exclusivo com nome e avatar seus", "Atendimento com IA e 300 mil tokens por semana", "Cartão (Stripe) e cripto", "PagSeguro e Asaas", "Automações e add-ons"],
  },
}

