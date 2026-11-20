import Image from "next/image"
import { FiArrowUpRight } from "react-icons/fi"
import { cn } from "@/lib/cn"
import { FEATURED_PARTNER as P } from "@/lib/partners"
import { MARKETPLACE_URL, type ShowcaseStore } from "@/lib/showcase"
import { display } from "./fonts"

export function Partner({ stores }: { stores: ShowcaseStore[] }) {
  const initials = P.name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")

  return (
    <section id="parceiros" className="scroll-mt-28 border-b border-ln-line">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:px-6 md:py-24 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
        <figure className="relative aspect-[4/3] overflow-hidden rounded-3xl sm:aspect-[4/5] border border-ln-line bg-[radial-gradient(120%_80%_at_70%_0%,#1f3b2b_0%,#121714_55%)]">
          {P.photo ? (
            <Image src={P.photo} alt={P.name} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          ) : (
            <span className={cn(display.className, "absolute inset-0 flex items-center justify-center text-[6rem] font-extrabold text-white/10 sm:text-[9rem]")} aria-hidden>
              {initials}
            </span>
          )}
          <span className="absolute inset-y-0 right-0 w-px bg-gradient-to-b from-transparent via-ln-green/60 to-transparent" aria-hidden />
          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-5 pt-16 sm:p-7 sm:pt-24">
            <p className={cn(display.className, "text-2xl font-bold text-white")}>{P.name}</p>
            <p className="text-sm text-white/70">{P.role}</p>
          </figcaption>
        </figure>

        <div>
          <h2 className={cn(display.className, "text-[2.15rem] font-extrabold leading-[1.02] tracking-[-0.03em] text-white sm:text-5xl")}>
            Quem vende
            <br />
            com o ShopEasy
          </h2>
          <blockquote className="mt-8 flex flex-col gap-5 border-l-2 border-ln-green pl-5 text-base leading-relaxed sm:pl-6 sm:text-lg text-ln-text/90">
            {P.quote.map((q) => (
              <p key={q.slice(0, 20)}>{q}</p>
            ))}
          </blockquote>

          <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-ln-line pt-8 sm:gap-6">
            {P.facts.map((f) => (
              <div key={f.title}>
                <dt className={cn(display.className, "font-bold text-white")}>{f.title}</dt>
                <dd className="mt-1 text-xs text-ln-muted sm:text-sm">{f.text}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-wrap gap-2">
            {P.links.map((l) =>
              l.href ? (
                <a
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noopener"
                  className="flex items-center gap-1.5 rounded-full border border-ln-line px-4 py-2 text-sm font-medium text-ln-text transition hover:border-white/25 hover:bg-white/5"
                >
                  {l.label} <FiArrowUpRight className="size-3.5" />
                </a>
              ) : (
                <span key={l.label} className="rounded-full border border-ln-line px-4 py-2 text-sm font-medium text-ln-muted">
                  {l.label}
                </span>
              ),
            )}
          </div>

          {stores.length > 0 && (
            <div className="mt-12 flex flex-wrap items-center gap-4">
              <span className="flex -space-x-2.5">
                {stores.slice(0, 6).map((s) =>
                  s.iconUrl ? (
                    <Image key={s.guildId} src={s.iconUrl} alt="" width={36} height={36} className="size-9 rounded-full object-cover ring-2 ring-ln-bg" />
                  ) : (
                    <span key={s.guildId} className="flex size-9 items-center justify-center rounded-full bg-ln-raised text-xs font-semibold text-ln-text ring-2 ring-ln-bg">
                      {s.name.slice(0, 2).toUpperCase()}
                    </span>
                  ),
                )}
              </span>
              <a href={MARKETPLACE_URL} target="_blank" rel="noopener" className="text-sm text-ln-muted underline-offset-4 hover:text-ln-text hover:underline">
                Veja outras lojas que vendem com o ShopEasy no marketplace
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
