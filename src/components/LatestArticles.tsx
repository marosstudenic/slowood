import type { CmsArticleSummary } from "@riqmi/cms-client";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cms, formatArticleDate } from "@/lib/cms";

// Latest 3 published articles for the homepage. Degrades to nothing (no section)
// if the CMS is unreachable or has no articles, so the homepage never shows an
// empty blog block.
async function loadLatest(): Promise<CmsArticleSummary[]> {
  try {
    const { items } = await cms.listArticles({ limit: 3 });
    return items;
  } catch (error) {
    console.error("[home] failed to load latest articles", error);
    return [];
  }
}

export const LatestArticles = async () => {
  const articles = await loadLatest();
  if (articles.length === 0) return null;

  return (
    <section>
      <div className="flex items-baseline justify-between mb-2 max-md:px-6">
        <h2 className="uppercase font-bold text-lg tracking-wider">Blog</h2>
        <Link
          href="/blog"
          className="uppercase text-sm underline tracking-wider"
        >
          Zobraziť všetko
        </Link>
      </div>
      <div className="grid grid-cols-3 max-md:grid-cols-1 gap-8">
        {articles.map((article) => (
          <Link
            href={`/blog/${article.slug}`}
            key={article.id}
            className="w-full flex flex-col hover:scale-105 transition-all cursor-pointer max-md:px-6"
          >
            {article.coverImage?.url && (
              <Image
                src={article.coverImage.url}
                alt={article.coverImage.altText}
                width={600}
                height={400}
                className="object-cover w-full h-48"
              />
            )}
            <div className="pt-2 flex justify-between items-start gap-4">
              <div>
                <p className="text-sm text-primary-text">
                  {formatArticleDate(article.publishedAt)}
                </p>
                <p className="uppercase font-twCent tracking-wider text-md pt-1">
                  {article.title}
                </p>
              </div>
              <ArrowRight strokeWidth={1} className="shrink-0 mt-1" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};
