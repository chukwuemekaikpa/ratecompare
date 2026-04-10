import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { NewsCard } from "@/components/news/news-card";
import { newsArticles } from "@/lib/data";

export const metadata = {
  title: "Financial News",
  description:
    "Stay up to date with the latest CBN policy updates, SEC announcements, rate changes, and market developments in Nigeria.",
};

export default function NewsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
            Financial News
          </h1>
          <p className="text-sm text-text-secondary mb-8">
            CBN policy updates, SEC announcements, rate changes, and market
            insights
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {newsArticles.map((article, i) => (
              <NewsCard
                key={article.id}
                article={article}
                index={i}
                className="w-full"
              />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
