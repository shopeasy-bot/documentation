import { blog } from "@/lib/sourcer";
import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/site/site-shell";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";

export const metadata: Metadata = pageMetadata({ title: "Blog", ogTitle: "Novidades do ShopEasy", description: "Atualizações do ShopEasy, o bot de vendas grátis para Discord: novos comandos, gateways, IA e melhorias na dashboard e no marketplace.", path: "/blog" });

const fmt = (d: Date | string, month: "long" | "short" = "long") =>
  new Date(d).toLocaleDateString("pt-BR", { day: "2-digit", month, year: "numeric" });

// No celular mostra só as 2 primeiras tags para o item não virar uma parede de etiquetas.
function PostTags({ tags }: { tags?: string[] }) {
  if (!tags?.length) return null;
  const hidden = tags.length - 2;
  return (
    <span className="tags">
      {tags.map((tag, i) => <span key={tag} className={i >= 2 ? "tag tag-extra" : "tag"}>{tag}</span>)}
      {hidden > 0 && <span className="tag tag-more">+{hidden}</span>}
    </span>
  );
}

// "v4-1-0" -> "v4.1.0": a versão do bot vira a capa do post.
const version = (url: string) => { const m = url.split("/").pop()?.match(/^v(\d+)-(\d+)-(\d+)$/); return m ? `v${m[1]}.${m[2]}.${m[3]}` : null };

export default function BlogPage() {
  const posts = blog.getPages().sort((a, b) => {
    const dateA = a.data.date ? new Date(a.data.date).getTime() : 0;
    const dateB = b.data.date ? new Date(b.data.date).getTime() : 0;
    return dateB - dateA;
  });

  const [featured, ...rest] = posts;

  return (
    <main>
      <PageHero narrow title="Novidades do ShopEasy" lead="O que mudou no bot, na dashboard e no marketplace, atualização por atualização." />

      <section className="page">
        <div className="wrap">
          {featured && (
            <Link href={featured.url} className="bl-feat">
              <span className="bl-feat-copy">
                <span className="bl-meta"><b>Mais recente</b>{featured.data.date && <time>{fmt(featured.data.date)}</time>}</span>
                <h2>{featured.data.title}</h2>
                {featured.data.description && <p>{featured.data.description}</p>}
                <PostTags tags={featured.data.tags} />
                <span className="bl-read">Ler a atualização<ArrowRight aria-hidden="true" /></span>
              </span>
              <span className="bl-cover" aria-hidden="true">
                <span className="bl-note bl-note-back" />
                <span className="bl-note bl-note-mid" />
                <span className="bl-note">
                  <span className="bl-note-head">
                    <span className="bl-note-logo"><svg><use href="#logo" /></svg></span>
                    <span><b>ShopEasy</b><small>Nota de atualização</small></span>
                    {version(featured.url) ? <span className="bl-v">{version(featured.url)}</span> : null}
                  </span>
                  <span className="bl-note-list">
                    {(featured.data.tags ?? []).filter((t) => !/atualiza|novidade/i.test(t)).slice(0, 4).map((t) => (
                      <span key={t}><Check />{t.length <= 2 ? t.toUpperCase() : t.charAt(0).toUpperCase() + t.slice(1)}</span>
                    ))}
                  </span>
                </span>
              </span>
            </Link>
          )}

          {rest.length > 0 && (
            <>
              <h2 className="bl-head">Atualizações anteriores</h2>
              <ul className="bl-grid">
                {rest.map((post) => (
                  <li key={post.url}>
                    <Link href={post.url} className="bl-card">
                      <span className="bl-card-top">
                        {version(post.url) ? <span className="bl-v">{version(post.url)}</span> : null}
                        {post.data.date ? <time>{fmt(post.data.date, "short")}</time> : null}
                        <ArrowUpRight className="bl-go" aria-hidden="true" />
                      </span>
                      <b>{post.data.title}</b>
                      {post.data.description && <span className="bl-desc">{post.data.description}</span>}
                      <PostTags tags={post.data.tags} />
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </section>
    </main>
  );
}
