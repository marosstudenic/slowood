import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cms, formatArticleDate } from "@/lib/cms";

type Params = Promise<{ slug: string }>;

// Pre-render published articles at build time; ISR keeps them fresh (revalidate 300).
export async function generateStaticParams() {
  try {
    const { items } = await cms.listArticles();
    return items.map((article) => ({ slug: article.slug }));
  } catch (error) {
    console.error("[blog] generateStaticParams failed", error);
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const detail = await cms.getArticle(slug);
  if (!detail) return {};

  const { article } = detail;
  return {
    title: article.metaTitle ?? article.title,
    description:
      article.metaDescription ?? article.description ?? article.excerpt,
    alternates: article.url ? { canonical: article.url } : undefined,
  };
}

export default async function ArticlePage({ params }: { params: Params }) {
  const { slug } = await params;
  const detail = await cms.getArticle(slug);
  if (!detail) notFound();

  const { article } = detail;

  return (
    <main className="py-6">
      <div className="px-6 md:px-0">
        <Link
          href="/blog"
          className="text-sm uppercase text-primary-text hover:text-black"
        >
          ← Blog
        </Link>

        <h1 className="text-3xl font-bold uppercase pt-4">{article.title}</h1>

        <div className="flex flex-wrap items-center gap-x-3 text-sm text-primary-text pt-2">
          {article.author?.name && <span>{article.author.name}</span>}
          {article.author?.name && <span>·</span>}
          <span>{formatArticleDate(article.publishedAt)}</span>
        </div>
      </div>

      {article.coverImage?.url && (
        <div className="relative h-64 md:h-96 w-full overflow-hidden mt-6">
          <Image
            src={article.coverImage.url}
            alt={article.coverImage.altText}
            fill
            priority
            sizes="(min-width: 1040px) 1040px, 100vw"
            className="object-cover"
          />
        </div>
      )}

      {/* contentHtml is rendered server-side from trusted Riqmi markdown. */}
      <div
        className="prose prose-neutral max-w-none px-6 md:px-0 pt-8"
        dangerouslySetInnerHTML={{ __html: article.contentHtml }}
      />
    </main>
  );
}
