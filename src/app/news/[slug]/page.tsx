import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { newsArticles, getArticleBySlug } from "@/lib/data";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

const categoryColors: Record<string, string> = {
  Policy: "bg-purple-100 text-purple-800 dark:bg-purple-950/40 dark:text-purple-400",
  Rates: "bg-green-100 text-green-800 dark:bg-green-950/40 dark:text-green-400",
  Regulation: "bg-blue-100 text-blue-800 dark:bg-blue-950/40 dark:text-blue-400",
  Market: "bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-400",
};

export function generateStaticParams() {
  return newsArticles.map((article) => ({
    slug: article.slug,
  }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const article = getArticleBySlug(params.slug);
  if (!article) return { title: "Article Not Found" };
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = getArticleBySlug(params.slug);

  if (!article) {
    notFound();
  }

  // If article has external URL and no content, redirect would happen client-side
  // But we show a readable page regardless
  const hasContent = article.content && article.content.trim().length > 0;
  const paragraphs = hasContent ? article.content.split("\n\n").filter(Boolean) : [];

  const publishDate = new Date(article.publishedAt).toLocaleDateString("en-NG", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <article className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
          {/* Back link */}
          <Link
            href="/news"
            className="inline-flex items-center gap-1.5 text-sm text-text-secondary hover:text-foreground transition-colors mb-6"
          >
            <ArrowLeft size={14} />
            Back to News
          </Link>

          {/* Article header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <span
                className={`text-[11px] font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider ${
                  categoryColors[article.categoryTag] || "bg-gray-100 text-gray-700"
                }`}
              >
                {article.categoryTag}
              </span>
              <span className="text-sm text-text-secondary">
                {article.readTimeMinutes} min read
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">
              {article.title}
            </h1>

            <p className="text-base sm:text-lg text-text-secondary leading-relaxed mb-4">
              {article.excerpt}
            </p>

            <div className="flex items-center gap-3 text-sm text-text-secondary">
              <span>{article.source}</span>
              <span className="w-1 h-1 rounded-full bg-text-secondary" />
              <time>{publishDate}</time>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-border mb-8" />

          {/* Article body */}
          {hasContent ? (
            <div className="prose-custom">
              {paragraphs.map((paragraph, i) => (
                <p
                  key={i}
                  className="text-[15px] sm:text-base text-foreground/90 leading-[1.8] mb-5"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          ) : (
            <div className="bg-subtle rounded-[14px] p-8 text-center">
              <p className="text-sm text-text-secondary mb-3">
                Full article content is not available yet.
              </p>
              {article.externalUrl && (
                <a
                  href={article.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-brand text-white text-sm font-medium hover:opacity-90 transition-all"
                >
                  Read on {article.source}
                </a>
              )}
            </div>
          )}

          {/* External link if available */}
          {article.externalUrl && hasContent && (
            <div className="mt-8 pt-6 border-t border-border">
              <a
                href={article.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-brand hover:underline"
              >
                Read original article on {article.source}
              </a>
            </div>
          )}
        </article>
      </main>
      <Footer />
    </div>
  );
}
