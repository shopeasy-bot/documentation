import Image from "next/image"
import { cn } from "@/lib/cn"
import { ggsans } from "@/components/discord/font"
import { MARKETPLACE_URL, type Showcase, type ShowcaseStore, type StoreTrust } from "@/lib/showcase"

const TRUST_LABEL: Record<StoreTrust, string> = {
  top: "Top vendedor",
  trusted: "Loja confiável",
  active: "Loja ativa",
  new: "Loja nova",
}

const brl = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })

/** Ícone de servidor como no Discord: redondo, vira quadrado arredondado ao passar o mouse. */
function ServerIcon({ store }: { store: ShowcaseStore }) {
  const detail = [TRUST_LABEL[store.trust], store.sales ? `${store.sales} vendas` : null].filter(Boolean).join(", ")
  return (
    <a
      href={`${MARKETPLACE_URL}/loja/${store.guildId}`}
      target="_blank"
      rel="noopener"
      aria-label={`${store.name}: ${detail}`}
      className="group/icon relative flex shrink-0 flex-col items-center outline-none"
    >
      <span
        className={cn(
          "flex size-14 items-center justify-center overflow-hidden rounded-[28px] bg-dc-chat text-base font-semibold text-dc-header transition-[border-radius,background-color] duration-200",
          "group-hover/icon:rounded-2xl group-hover/icon:bg-emerald-600 group-focus-visible/icon:rounded-2xl group-focus-visible/icon:ring-2 group-focus-visible/icon:ring-dc-link",
        )}
      >
        {store.iconUrl ? (
          <Image src={store.iconUrl} alt="" width={56} height={56} className="size-14 object-cover" />
        ) : (
          store.name
            .split(/\s+/)
            .slice(0, 2)
            .map((w) => w[0])
            .join("")
            .toUpperCase()
        )}
      </span>
      {/* Indicador e balão, os mesmos do Discord, só que na horizontal */}
      <span className="mt-1.5 h-1 w-0 rounded-full bg-white transition-all duration-200 group-hover/icon:w-5 group-focus-visible/icon:w-5" aria-hidden />
      <span className="mt-1 w-20 truncate text-center text-xs text-dc-muted group-hover/icon:text-dc-header" aria-hidden>
        {store.name}
      </span>
      <span
        className="pointer-events-none absolute bottom-full z-20 mb-2 hidden w-max max-w-56 rounded-md bg-dc-darker px-3 py-2 text-left text-sm shadow-xl group-hover/icon:block group-focus-visible/icon:block"
        aria-hidden
      >
        <span className="block font-semibold text-dc-header">{store.name}</span>
        <span className="block text-xs text-dc-muted">{detail}</span>
      </span>
    </a>
  )
}

export function ServerRail({ data }: { data: Showcase }) {
  const { stores, listings, categories } = data

  return (
    <div className={cn(ggsans.className, "flex flex-col gap-12")}>
      {stores.length > 0 ? (
        <div className="rounded-2xl bg-dc-darker px-4 pb-4 pt-6 ring-1 ring-white/5">
          <div className="flex gap-3 overflow-x-auto pb-2 pt-16 -mt-16 [scrollbar-width:thin]">
            {stores.map((s) => (
              <ServerIcon key={s.guildId} store={s} />
            ))}
          </div>
          <p className="mt-2 text-sm text-dc-muted">
            Clique em uma loja para abrir a vitrine dela no{" "}
            <a href={MARKETPLACE_URL} target="_blank" rel="noopener" className="text-dc-link hover:underline">
              marketplace
            </a>
            .
          </p>
        </div>
      ) : null}

      {listings.length > 0 && (
        <div>
          <div className="mb-4 flex items-baseline justify-between gap-4">
            <h3 className="text-lg font-semibold text-dc-header">À venda agora</h3>
            <a href={`${MARKETPLACE_URL}/produtos`} target="_blank" rel="noopener" className="text-sm text-dc-link hover:underline">
              Ver todos os produtos
            </a>
          </div>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-4">
            {listings.map((l, i) => (
              <li key={l.id} className={cn(i >= 4 && "hidden md:block")}>
                <a href={`${MARKETPLACE_URL}/produto/${l.id}`} target="_blank" rel="noopener" className="group block outline-none">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-dc-container ring-1 ring-white/5 group-focus-visible:ring-2 group-focus-visible:ring-dc-link">
                    {l.thumbnailUrl ? (
                      // Imagem livre do vendedor (qualquer host https): <img> direto, sem otimizador.
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={l.thumbnailUrl} alt="" loading="lazy" referrerPolicy="no-referrer" className="size-full object-cover" />
                    ) : null}
                    {!l.inStock && (
                      <span className="absolute right-2 top-2 rounded bg-black/75 px-1.5 py-0.5 text-xs text-white">Esgotado</span>
                    )}
                  </div>
                  <p className="mt-2 line-clamp-2 text-sm font-medium text-dc-header group-hover:underline">{l.title}</p>
                  <p className="mt-0.5 flex flex-wrap items-baseline gap-x-2 text-sm">
                    {l.price !== null && <span className="font-semibold text-emerald-400">{brl(l.price)}</span>}
                    {l.originalPrice && l.price !== null && l.originalPrice > l.price ? (
                      <span className="text-xs text-dc-muted line-through">{brl(l.originalPrice)}</span>
                    ) : null}
                    {l.store.name && <span className="w-full truncate text-xs text-dc-muted">{l.store.name}</span>}
                  </p>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {categories.length > 0 && (
        <p className="text-base leading-relaxed text-dc-muted">
          Tem loja de{" "}
          {categories.slice(0, 8).map((c, i, arr) => (
            <span key={c.slug}>
              <a href={`${MARKETPLACE_URL}/c/${c.slug}`} target="_blank" rel="noopener" className="text-dc-text underline decoration-dc-border underline-offset-4 hover:decoration-emerald-400">
                {c.label.toLowerCase()}
              </a>
              {i < arr.length - 2 ? ", " : i === arr.length - 2 ? " e " : "."}
            </span>
          ))}
        </p>
      )}
    </div>
  )
}
