import type { Metadata } from "next";
import type { CmsArticleSummary } from "@riqmi/cms-client";
import Image from "next/image";
import Link from "next/link";
import { cms, formatArticleDate } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Blog — Slowood",
  description: "Novinky, inšpirácie a príbehy zo sveta Slowood.",
};

// `tag` filtering stays wired (supports /blog?tag=…) but is not surfaced in the
// UI for now — re-add a tag nav here to expose it.
type SearchParams = Promise<{ tag?: string }>;

// listArticles throws on any non-2xx (e.g. site_not_found) — degrade to an empty
// blog rather than crashing the page if the CMS is unreachable or empty.
async function loadArticles(tag?: string): Promise<CmsArticleSummary[]> {
  try {
    const { items } = await cms.listArticles({ tag });
    return items;
  } catch (error) {
    console.error("[blog] failed to load from Riqmi CMS", error);
    return [];
  }
}

export default async function BlogPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const { tag: activeTag } = await searchParams;
  const articles = await loadArticles(activeTag);

  return (
    <main className="py-6">
      <div className="px-6 md:px-0">
        <h2 className="text-2xl font-bold uppercase">Blog</h2>
        <p className="text-primary-text pt-2">
          Novinky, inšpirácie a príbehy zo sveta Slowood.
        </p>
      </div>

      {articles.length === 0 ? (
        <p className="text-primary-text px-6 md:px-0 pt-10">
          {activeTag
            ? "K tomuto štítku zatiaľ nie sú žiadne články."
            : "Zatiaľ tu nie sú žiadne články. Čoskoro pribudnú."}
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12 pt-10">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      )}
    </main>
  );
}

function ArticleCard({ article }: { article: CmsArticleSummary }) {
  return (
    <article className="px-6 md:px-0">
      <Link href={`/blog/${article.slug}`} className="group block">
        {article.coverImage?.url && (
          <div className="relative h-60 w-full overflow-hidden">
            <Image
              src={article.coverImage.url}
              alt={article.coverImage.altText}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        )}
        <h3 className="text-xl font-bold uppercase pt-4 group-hover:underline">
          {article.title}
        </h3>
      </Link>
      <p className="text-sm text-primary-text pt-1">
        {formatArticleDate(article.publishedAt)}
      </p>
      {article.excerpt && (
        <p className="text-primary-text pt-2">{article.excerpt}</p>
      )}
    </article>
  );
}
