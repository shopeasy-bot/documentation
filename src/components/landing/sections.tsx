import Image from "next/image"
import Link from "next/link"
import type { ReactNode } from "react"
import { FaCrown, FaDiscord, FaKey } from "react-icons/fa6"
import { FiCheck, FiDatabase, FiDownload, FiFileText, FiMessageSquare, FiPenTool, FiX } from "react-icons/fi"
import { cn } from "@/lib/cn"
import { display } from "./fonts"

const h2 = cn(display.className, "text-[2.15rem] font-extrabold leading-[1.02] tracking-[-0.03em] text-white sm:text-5xl")

/* --------------------------------- Nichos --------------------------------- */

const NICHES: { icon: ReactNode; tint: string; title: string; text: string }[] = [
  { icon: <FiDatabase />, tint: "text-emerald-400", title: "Moedas e itens de jogos", text: "Pacotes de moedas, skins e itens raros com entrega na hora." },
  { icon: <FaCrown />, tint: "text-amber-400", title: "Cargos VIP e assinaturas", text: "Acesso mensal com o cargo liberado assim que o pagamento cai." },
  { icon: <FiFileText />, tint: "text-neutral-200", title: "E-books e cursos", text: "PDFs, aulas e materiais enviados direto no privado do cliente." },
  { icon: <FaKey />, tint: "text-indigo-400", title: "Keys e licenças", text: "Chaves de jogos, softwares e gift cards saindo do estoque sozinhas." },
  { icon: <FiPenTool />, tint: "text-pink-400", title: "Serviços sob encomenda", text: "Design, edição, bots e configurações com pagamento antecipado." },
  { icon: <FiDownload />, tint: "text-teal-400", title: "Arquivos e templates", text: "Packs, presets, configs e qualquer arquivo para download." },
]

export function Niches() {
  return (
    <section className="border-b border-ln-line">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 md:py-24">
        <h2 className={h2}>
          Se é digital, dá
          <br />
          para vender
        </h2>
        <p className="mt-5 max-w-lg text-lg text-ln-muted">Lojas de jogos, criadores de conteúdo, autores e prestadores de serviço vendem pelo próprio servidor.</p>
        <ul className="mt-10 grid grid-cols-2 overflow-hidden rounded-3xl border border-ln-line md:mt-14 lg:grid-cols-3">
          {NICHES.map((n) => (
            <li key={n.title} className="-mb-px -mr-px border-b border-r border-ln-line p-5 sm:p-7">
              <span className={cn("flex size-10 items-center justify-center rounded-xl bg-ln-raised text-lg sm:size-11 sm:text-xl", n.tint)}>{n.icon}</span>
              <h3 className="mt-5 text-[15px] font-semibold leading-snug text-white sm:mt-8 sm:text-base">{n.title}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-ln-muted sm:text-sm">{n.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ------------------------------- Comparação ------------------------------- */

const ROWS = [
  { topic: "Atendimento", dm: "Você responde um cliente de cada vez.", bot: "O bot atende todos os clientes ao mesmo tempo." },
  { topic: "Pagamento", dm: "Abrir o banco e conferir comprovante por comprovante.", bot: "Confirmado automaticamente." },
  { topic: "Entrega", dm: "Copiar o produto e mandar manualmente.", bot: "O produto chega no privado assim que o pagamento cai." },
  { topic: "Estoque", dm: "Controle na planilha ou na memória.", bot: "Baixa automática a cada venda." },
  { topic: "Horário", dm: "Só vende quando você está online.", bot: "A loja vende 24 horas por dia." },
]

export function Compare() {
  return (
    <section className="border-b border-ln-line">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 md:py-24">
        <h2 className={h2}>
          Vender pela DM cansa.
          <br />
          Deixe o bot cuidar disso.
        </h2>
        <p className="mt-5 text-lg text-ln-muted">O que muda no seu dia quando a loja passa a funcionar sozinha.</p>

        <ul className="mt-10 flex flex-col gap-3 md:hidden">
          {ROWS.map((r) => (
            <li key={r.topic} className="overflow-hidden rounded-2xl border border-ln-line">
              <p className="px-5 pb-3 pt-4 text-sm font-semibold text-white">{r.topic}</p>
              <p className="flex gap-3 px-5 pb-3 text-sm text-ln-muted">
                <FiX className="mt-1 size-3.5 shrink-0" />
                {r.dm}
              </p>
              <p className="flex gap-3 border-t border-white/10 bg-[linear-gradient(120deg,#173d27,#122319)] px-5 py-3 text-sm text-ln-text">
                <FiCheck className="mt-1 size-3.5 shrink-0 text-ln-green" />
                {r.bot}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-14 hidden overflow-hidden rounded-3xl border border-ln-line md:grid md:grid-cols-2">
          <div className="p-7 sm:p-9">
            <p className="flex items-center gap-2.5 font-semibold text-ln-text">
              <FiMessageSquare className="text-ln-muted" /> Vendendo pela DM
            </p>
            <ul className="mt-6">
              {ROWS.map((r) => (
                <li key={r.topic} className="flex gap-3 border-t border-ln-line py-4">
                  <FiX className="mt-1 size-3.5 shrink-0 text-ln-muted" />
                  <span>
                    <span className="block text-sm font-semibold text-ln-text">{r.topic}</span>
                    <span className="text-sm text-ln-muted">{r.dm}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="border-t border-ln-line bg-[linear-gradient(160deg,#173d27_0%,#122319_45%,#111613_100%)] p-7 sm:p-9 md:border-l md:border-t-0">
            <p className="flex items-center gap-2.5 font-semibold text-white">
              <Image src="/shopeasy.svg" alt="" width={18} height={18} /> Com o ShopEasy
            </p>
            <ul className="mt-6">
              {ROWS.map((r) => (
                <li key={r.topic} className="flex gap-3 border-t border-white/10 py-4">
                  <FiCheck className="mt-1 size-3.5 shrink-0 text-ln-green" />
                  <span>
                    <span className="block text-sm font-semibold text-white">{r.topic}</span>
                    <span className="text-sm text-ln-text/80">{r.bot}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

/* -------------------------------- Passos -------------------------------- */

const STEPS: { title: string; text: string; chip: ReactNode }[] = [
  {
    title: "Adicione o bot ao servidor",
    text: "Clique em Adicionar ao Discord, escolha seu servidor e autorize.",
    chip: (
      <>
        <FaDiscord className="text-dc-blurple" /> ShopEasy entrou no servidor
      </>
    ),
  },
  {
    title: "Cadastre produtos e pagamentos",
    text: "Defina preço e estoque e conecte sua conta de pagamento.",
    chip: (
      <>
        <code className="rounded bg-dc-blurple/25 px-1.5 py-0.5 font-mono text-[12px] text-[#c9cdfb]">/produto criar</code> nome, preço, estoque
      </>
    ),
  },
  {
    title: "Publique a vitrine",
    text: "Envie o produto no canal da loja. A partir daí, as vendas acontecem sozinhas.",
    chip: (
      <>
        <code className="rounded bg-dc-blurple/25 px-1.5 py-0.5 font-mono text-[12px] text-[#c9cdfb]">/produto definir</code> #loja
      </>
    ),
  },
]

export function Steps() {
  return (
    <section id="como-funciona" className="scroll-mt-28 border-b border-ln-line">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 md:py-24">
        <h2 className={cn(h2, "max-w-xl")}>Do convite à primeira venda em poucos minutos</h2>
        <p className="mt-5 max-w-lg text-lg text-ln-muted">Não precisa programar. Tudo é feito com comandos e painéis dentro do próprio Discord.</p>
        <ol className="mt-10 grid md:mt-14 gap-10 md:grid-cols-3 md:gap-6">
          {STEPS.map((s, i) => (
            <li key={s.title} className="flex flex-col border-t border-ln-line">
              <span className="-mt-px h-0.5 w-10 bg-ln-green" aria-hidden />
              <p className="mt-6 text-sm font-semibold text-ln-green">Passo {i + 1}</p>
              <h3 className="mt-1 text-lg font-semibold text-white">{s.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ln-muted">{s.text}</p>
              <p className="mt-6 flex items-center gap-2 rounded-lg bg-dc-container px-3 py-2.5 text-[13px] text-dc-muted">{s.chip}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ------------------------------ Chamada final ------------------------------ */

export function FinalCta() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 md:py-24">
      <div className="relative overflow-hidden rounded-3xl border border-ln-green/25 bg-[linear-gradient(120deg,#123220_0%,#1a4a2f_60%,#205c39_100%)] px-6 py-10 sm:px-12 sm:py-14">
        <Image
          src="/shopeasy.svg"
          alt=""
          width={420}
          height={420}
          aria-hidden
          className="pointer-events-none absolute -right-16 -top-20 w-[26rem] rotate-12 opacity-20 mix-blend-luminosity"
        />
        <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className={cn(display.className, "text-[2.15rem] font-extrabold leading-[1.02] tracking-[-0.03em] text-white sm:text-5xl")}>
              Abra sua loja
              <br />
              no Discord hoje
            </h2>
            <p className="mt-4 text-ln-text/80">Grátis para começar e sem comissão sobre as vendas.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href="/invite"
              target="_blank"
              className="flex items-center justify-center gap-2.5 rounded-full bg-ln-green px-6 py-3.5 font-semibold text-ln-green-ink transition hover:brightness-110"
            >
              <FaDiscord className="size-5" /> Adicionar ao Discord
            </Link>
            <Link href="/plans" className="rounded-full border border-white/25 px-6 py-3.5 text-center font-semibold text-white transition hover:bg-white/10">
              Ver planos
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

/* -------------------------------- Rodapé -------------------------------- */

const COLUMNS = [
  {
    title: "Produto",
    links: [
      { label: "Planos", href: "/plans" },
      { label: "Documentação", href: "/docs" },
      { label: "Bot exclusivo", href: "/bot-exclusivo" },
      { label: "App Android", href: "/app" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    title: "Empresa",
    links: [
      { label: "Termos de uso", href: "/terms" },
      { label: "Suporte", href: "/support" },
      { label: "Comunicados", href: "/blog" },
    ],
  },
  {
    title: "Feedback",
    links: [
      { label: "Reclamações", href: "/reclamacoes" },
      { label: "Sugestões", href: "/sugestoes" },
    ],
  },
]

export function LandingFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-ln-line bg-[linear-gradient(to_bottom,#0f1311_40%,#11281b)]">
      <div className="mx-auto max-w-6xl px-5 pt-14 sm:px-6 md:pt-20">
        <div className="grid grid-cols-3 gap-x-4 gap-y-12 lg:grid-cols-[minmax(0,1.3fr)_repeat(3,minmax(0,0.6fr))]">
          <div className="col-span-3 lg:col-span-1">
            <p className={cn(display.className, "flex items-center gap-2 text-xl font-bold text-white")}>
              <Image src="/shopeasy.svg" alt="" width={22} height={22} /> ShopEasy
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ln-muted">
              Bot de vendas para Discord. Monte sua loja, receba pagamentos e venda sem pagar comissão.
            </p>
            <div className="mt-6 max-w-sm rounded-xl bg-dc-container p-4">
              <p className="text-[11px] font-semibold uppercase text-dc-muted">Você foi convidado para entrar em um servidor</p>
              <div className="mt-3 flex items-center gap-3">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-dc-darker">
                  <Image src="/shopeasy.svg" alt="" width={26} height={26} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-dc-header">Comunidade ShopEasy</p>
                  <p className="flex items-center gap-1.5 text-xs text-dc-muted">
                    <span className="size-2 shrink-0 rounded-full bg-[#23a55a]" /> Suporte, novidades e dicas de venda
                  </p>
                </div>
                <Link href="/discord" target="_blank" className="rounded bg-dc-green px-4 py-2 text-sm font-medium text-white hover:brightness-110">
                  Entrar
                </Link>
              </div>
            </div>
          </div>
          {COLUMNS.map((c) => (
            <div key={c.title}>
              <p className={cn(display.className, "font-bold text-white")}>{c.title}</p>
              <ul className="mt-4 flex flex-col gap-3 text-sm">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-ln-muted hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col justify-between gap-2 border-t border-ln-line pt-6 text-xs text-ln-muted sm:flex-row">
          <p>© {new Date().getFullYear()} ShopEasy. Todos os direitos reservados.</p>
          <p>Discord é marca registrada da Discord Inc.</p>
        </div>
      </div>
      <p
        aria-hidden
        className={cn(
          display.className,
          "pointer-events-none mt-6 select-none whitespace-nowrap text-center text-[22vw] font-extrabold leading-[0.78] tracking-[-0.05em] text-transparent",
          "bg-[linear-gradient(to_bottom,rgba(74,222,128,0.22),rgba(74,222,128,0.02))] bg-clip-text",
        )}
      >
        shopeasy
      </p>
    </footer>
  )
}
