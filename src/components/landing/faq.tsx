"use client"

import { useState } from "react"
import { FiChevronDown } from "react-icons/fi"
import { cn } from "@/lib/cn"
import { DISCORD_SUPPORT_URL } from "@/lib/contacts"
import { display } from "./fonts"

const FAQS = [
  {
    q: "Como começo a vender com o ShopEasy?",
    a: "Adicione o bot ao seu servidor, conecte uma forma de pagamento com /pagamento configurar e crie o primeiro produto com /produto criar. Em poucos minutos a loja está no ar.",
  },
  {
    q: "O ShopEasy cobra comissão sobre as vendas?",
    a: "Não. O ShopEasy não fica com nenhuma porcentagem das suas vendas. Se o seu provedor de pagamento tiver tarifa própria, ela continua sendo cobrada por ele.",
  },
  {
    q: "Quais formas de pagamento meus clientes podem usar?",
    a: "Pix (PIX Manual, Bravex Pay, Carteira ShopEasy, Mercado Pago, EFI Pay, PagSeguro e Asaas), cartão pela Stripe, criptomoedas pela NowPayments e saldo da loja. Cada gateway tem um plano mínimo.",
  },
  {
    q: "Preciso saber programar para configurar minha loja?",
    a: "Não. Tudo é feito com comandos e painéis dentro do próprio Discord, ou pela dashboard no navegador.",
  },
  {
    q: "Posso personalizar a aparência da minha loja?",
    a: "Sim. A partir do plano Essencial você muda a cor da loja, o card de produto e o card de ticket, além do nome e do avatar do bot no servidor. No Completo, você tem um bot exclusivo, só seu.",
  },
]

export function Faq() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section className="border-b border-ln-line">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-6 md:py-24 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)]">
        <div>
          <h2 className={cn(display.className, "text-[2.15rem] font-extrabold leading-[1.02] tracking-[-0.03em] text-white sm:text-5xl")}>
            Perguntas
            <br />
            frequentes
          </h2>
          <p className="mt-5 text-sm text-ln-muted">
            Não achou sua resposta? Fale com o time na{" "}
            <a href={DISCORD_SUPPORT_URL} target="_blank" rel="noopener" className="text-ln-green underline underline-offset-4">
              comunidade do Discord
            </a>
            .
          </p>
        </div>
        <ul className="border-t border-ln-line">
          {FAQS.map((f, i) => {
            const isOpen = open === i
            return (
              <li key={f.q} className="border-b border-ln-line">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left font-semibold text-white outline-none focus-visible:text-ln-green"
                >
                  {f.q}
                  <FiChevronDown className={cn("size-5 shrink-0 text-ln-muted transition-transform duration-300", isOpen && "rotate-180")} />
                </button>
                <div id={`faq-${i}`} className={cn("grid transition-[grid-template-rows] duration-300", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                  <p className="overflow-hidden pr-10 leading-relaxed text-ln-muted">
                    <span className="block pb-6">{f.a}</span>
                  </p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
