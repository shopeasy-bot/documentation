import Image from "next/image";
import type { ReactNode } from "react";
import { FiArrowUpRight, FiAward, FiBookOpen, FiCode, FiGift, FiMonitor, FiPenTool, FiShield, FiStar, FiTrendingUp, FiTv, FiUsers } from "react-icons/fi";
import { cn } from "@/lib/cn";
import { MARKETPLACE_URL, type Showcase, type ShowcaseStore, type StoreTrust } from "@/lib/showcase";

const TRUST: Record<StoreTrust, { label: string; className: string; icon: ReactNode }> = {
  top: { label: "Top vendedor", className: "bg-amber-500/15 text-amber-600 dark:text-amber-400", icon: <FiAward /> },
  trusted: { label: "Confiável", className: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400", icon: <FiShield /> },
  active: { label: "Ativa", className: "bg-sky-500/15 text-sky-600 dark:text-sky-400", icon: <FiTrendingUp /> },
  new: { label: "Nova", className: "bg-neutral-500/15 text-neutral-600 dark:text-neutral-300", icon: <FiStar /> },
};

/** Nichos mostrados quando a API do marketplace não responde (ou ainda não tem categorias). */
const NICHES: { icon: ReactNode; label: string; example: string }[] = [
  { icon: <FiMonitor />, label: "Contas e jogos", example: "Contas, skins, itens e boosts" },
  { icon: <FiGift />, label: "Moedas e gift cards", example: "Créditos, moedas virtuais e recargas" },
  { icon: <FiTv />, label: "Assinaturas", example: "Streaming, VIPs e acessos mensais" },
  { icon: <FiCode />, label: "Bots e scripts", example: "Códigos, plugins e automações" },
  { icon: <FiPenTool />, label: "Design e serviços", example: "Artes, edições e consultorias" },
  { icon: <FiBookOpen />, label: "Cursos e e-books", example: "Materiais digitais com entrega imediata" },
];

const brl = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

function StoreAvatar({ store, size = 48 }: { store: Pick<ShowcaseStore, "name" | "iconUrl">; size?: number }) {
  if (store.iconUrl) {
    return (
      <Image
        src={store.iconUrl}
        alt=""
        width={size}
        height={size}
        className="shrink-0 rounded-2xl object-cover"
        style={{ width: size, height: size }}
      />
    );
  }
  return (
    <span
      className="flex shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500/30 to-emerald-700/30 font-semibold text-emerald-700 dark:text-emerald-300"
      style={{ width: size, height: size, fontSize: size / 2.6 }}
      aria-hidden
    >
      {store.name.slice(0, 2).toUpperCase()}
    </span>
  );
}

function StoreCard({ store }: { store: ShowcaseStore }) {
  const trust = TRUST[store.trust];
  return (
    <a
      href={`${MARKETPLACE_URL}/loja/${store.guildId}`}
      target="_blank"
      rel="noopener"
      className="group flex w-64 shrink-0 items-center gap-3 rounded-2xl border border-neutral-200/60 bg-white/60 p-3 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-500/30 hover:shadow-lg hover:shadow-emerald-500/5 dark:border-neutral-800/60 dark:bg-neutral-900/40"
    >
      <StoreAvatar store={store} />
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-1">
          <span className="truncate text-sm font-semibold text-neutral-900 dark:text-neutral-100">{store.name}</span>
          <FiArrowUpRight className="size-3.5 shrink-0 text-neutral-400 opacity-0 transition-opacity group-hover:opacity-100" />
        </span>
        <span className="mt-1 flex flex-wrap items-center gap-1.5 text-[11px]">
          <span className={cn("inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 font-medium", trust.className)}>
            {trust.icon}
            {trust.label}
          </span>
          {store.sales && <span className="text-neutral-500">{store.sales} vendas</span>}
        </span>
      </span>
    </a>
  );
}

export function StoreShowcase({ data }: { data: Showcase }) {
  const { stores, listings, categories } = data;
  // Duas fileiras correndo em sentidos opostos; com poucas lojas, uma só, e sem animação.
  const animate = stores.length >= 6;
  const rows = animate ? [stores.filter((_, i) => i % 2 === 0), stores.filter((_, i) => i % 2 === 1)] : [stores];

  return (
    <div className="flex flex-col gap-10">
      {stores.length > 0 && (
        <div className="flex flex-col gap-3 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          {rows.map((row, i) => (
            <div key={i} className="group/row flex overflow-hidden">
              <div
                className={cn(
                  "flex shrink-0 gap-3 pr-3",
                  animate && (i === 0 ? "animate-home-marquee" : "animate-home-marquee-reverse"),
                  animate && "group-hover/row:[animation-play-state:paused]",
                  !animate && "mx-auto flex-wrap justify-center",
                )}
              >
                {(animate ? [...row, ...row] : row).map((store, j) => (
                  <div key={`${store.guildId}-${j}`} aria-hidden={animate && j >= row.length ? true : undefined}>
                    <StoreCard store={store} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {listings.length > 0 && (
        <div className="flex flex-col gap-4">
          <div className="flex items-end justify-between gap-4 text-left">
            <div>
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">Em alta no marketplace</h3>
              <p className="text-sm text-neutral-500 dark:text-neutral-400">Produtos reais de lojas que vendem com o ShopEasy</p>
            </div>
            <a
              href={`${MARKETPLACE_URL}/produtos`}
              target="_blank"
              rel="noopener"
              className="hidden shrink-0 items-center gap-1 text-sm font-medium text-emerald-600 hover:underline dark:text-emerald-400 sm:inline-flex"
            >
              Ver todos <FiArrowUpRight />
            </a>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {listings.map((l) => (
              <a
                key={l.id}
                href={`${MARKETPLACE_URL}/produto/${l.id}`}
                target="_blank"
                rel="noopener"
                className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-200/60 bg-white/60 text-left transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/30 hover:shadow-xl hover:shadow-emerald-500/5 dark:border-neutral-800/60 dark:bg-neutral-900/40"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100 dark:bg-neutral-900">
                  {l.thumbnailUrl ? (
                    // Imagem livre do vendedor (qualquer host https): <img> direto, sem otimizador.
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={l.thumbnailUrl}
                      alt=""
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <span className="flex size-full items-center justify-center text-3xl text-neutral-300 dark:text-neutral-700">
                      <FiGift />
                    </span>
                  )}
                  {l.discountPercent ? (
                    <span className="absolute left-2 top-2 rounded-full bg-emerald-500 px-2 py-0.5 text-[10px] font-bold text-white">
                      -{Math.round(l.discountPercent)}%
                    </span>
                  ) : null}
                  {!l.inStock && (
                    <span className="absolute right-2 top-2 rounded-full bg-black/70 px-2 py-0.5 text-[10px] font-medium text-white">
                      Esgotado
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col gap-1 p-3">
                  <span className="line-clamp-2 text-sm font-medium text-neutral-900 dark:text-neutral-100">{l.title}</span>
                  {l.store.name && <span className="truncate text-[11px] text-neutral-500">{l.store.name}</span>}
                  {l.price !== null && (
                    <span className="mt-auto flex items-baseline gap-1.5 pt-1">
                      <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">{brl(l.price)}</span>
                      {l.originalPrice && l.originalPrice > l.price ? (
                        <span className="text-[11px] text-neutral-400 line-through">{brl(l.originalPrice)}</span>
                      ) : null}
                    </span>
                  )}
                </div>
              </a>
            ))}
          </div>
        </div>
      )}

      <div className="flex flex-col gap-4">
        <h3 className="text-left text-lg font-semibold text-neutral-900 dark:text-neutral-100">
          {categories.length ? "Lojas de todos os nichos" : "Feito para qualquer nicho digital"}
        </h3>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {categories.length
            ? categories.slice(0, 6).map((c) => (
                <a
                  key={c.slug}
                  href={`${MARKETPLACE_URL}/c/${c.slug}`}
                  target="_blank"
                  rel="noopener"
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-neutral-200/60 bg-neutral-50/40 p-4 text-left transition-all hover:border-emerald-500/30 hover:bg-emerald-500/5 dark:border-neutral-800/60 dark:bg-neutral-900/20"
                >
                  <span>
                    <span className="block text-sm font-semibold text-neutral-900 dark:text-neutral-100">{c.label}</span>
                    <span className="text-xs text-neutral-500">
                      {c.count} {c.count === 1 ? "anúncio" : "anúncios"}
                    </span>
                  </span>
                  <FiArrowUpRight className="size-4 text-neutral-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-emerald-500" />
                </a>
              ))
            : NICHES.map((n) => (
                <div
                  key={n.label}
                  className="flex items-start gap-3 rounded-2xl border border-neutral-200/60 bg-neutral-50/40 p-4 text-left dark:border-neutral-800/60 dark:bg-neutral-900/20"
                >
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/10 text-emerald-500">
                    {n.icon}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-neutral-900 dark:text-neutral-100">{n.label}</span>
                    <span className="text-xs text-neutral-500">{n.example}</span>
                  </span>
                </div>
              ))}
        </div>
      </div>

      <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-dashed border-emerald-500/40 bg-emerald-500/[0.04] p-5 text-left sm:flex-row">
        <div className="flex items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-500">
            <FiUsers />
          </span>
          <div>
            <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">Quer sua loja aqui?</p>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              Lojas do plano Completo podem publicar produtos no marketplace público do ShopEasy.
            </p>
          </div>
        </div>
        <a
          href={MARKETPLACE_URL}
          target="_blank"
          rel="noopener"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-500/40 px-4 py-2 text-sm font-medium text-emerald-600 transition-colors hover:bg-emerald-500/10 dark:text-emerald-400"
        >
          Conhecer o marketplace <FiArrowUpRight />
        </a>
      </div>
    </div>
  );
}
