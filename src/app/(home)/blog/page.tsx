import { blog } from "@/lib/sourcer";
import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "@/components/site/site-shell";

export const metadata: Metadata = {
  title: "Blog - ShopEasy",
  description: "Fique por dentro das novidades, atualizações e melhorias da plataforma ShopEasy.",
  openGraph: {
    title: "Blog - ShopEasy",
    description: "Fique por dentro das novidades, atualizações e melhorias da plataforma ShopEasy.",
    url: `${process.env.NEXT_PUBLIC_SITE_URL}/blog`,
  },
  twitter: {
    title: "Blog - ShopEasy",
    description: "Fique por dentro das novidades, atualizações e melhorias da plataforma ShopEasy.",
  },
};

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
            <Link href={featured.url} className="post-featured">
              <span className="post-meta">
                <b>Mais recente</b>
                {featured.data.date && <time>{fmt(featured.data.date)}</time>}
              </span>
              <h2 className="section-title">{featured.data.title}</h2>
              {featured.data.description && <p className="muted">{featured.data.description}</p>}
              <PostTags tags={featured.data.tags} />
            </Link>
          )}

          {rest.length > 0 && (
            <ul className="post-list">
              {rest.map((post) => (
                <li key={post.url}>
                  <Link href={post.url}>
                    {post.data.date ? <time>{fmt(post.data.date, "short")}</time> : <span />}
                    <span className="post-body">
                      <b>{post.data.title}</b>
                      {post.data.description && <span className="muted">{post.data.description}</span>}
                    </span>
                    <PostTags tags={post.data.tags} />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </main>
  );
}
