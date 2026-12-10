import { blog } from "@/lib/sourcer";
import { DocsBody } from "fumadocs-ui/page";
import { notFound } from "next/navigation";
import { getMDXComponents } from "@/mdx-components";
import Link from "next/link";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return blog.getPages().map((page) => ({ slug: page.slugs[0] }));
}

export async function generateMetadata(props: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const params = await props.params;
  const page = blog.getPage([params.slug]);
  if (!page) notFound();

  return {
    title: page.data.title,
    description: page.data.description,
    openGraph: {
      title: page.data.title,
      description: page.data.description,
      url: `${process.env.NEXT_PUBLIC_SITE_URL}${page.url}`,
      type: "article",
      publishedTime: page.data.date?.toISOString(),
    },
    alternates: {
      canonical: `${process.env.NEXT_PUBLIC_SITE_URL}${page.url}`,
    },
  };
}

export default async function BlogPostPage(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const page = blog.getPage([params.slug]);
  if (!page) notFound();

  const MDX = page.data.body;

  return (
    <main>
      <section className="page-hero narrow">
        <div className="wrap">
          <Link href="/blog" className="link back-link">Voltar para o blog</Link>
          <h1 className="display">{page.data.title}</h1>
          {page.data.description && <p className="lead">{page.data.description}</p>}
          <p className="post-meta on-mint">
            {page.data.date && (
              <time>{new Date(page.data.date).toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" })}</time>
            )}
            {page.data.tags?.map((tag) => <span key={tag} className="tag">{tag}</span>)}
          </p>
        </div>
      </section>

      <section className="page">
        <div className="wrap">
          <article className="post-article">
            <DocsBody className="max-w-none break-words [&_pre]:max-w-full [&_table]:block [&_table]:overflow-x-auto [&_img]:h-auto [&_img]:max-w-full">
              <MDX components={getMDXComponents()} />
            </DocsBody>
            <p className="post-end"><Link className="link" href="/blog">Ver todas as atualizações</Link></p>
          </article>
        </div>
      </section>
    </main>
  );
}
