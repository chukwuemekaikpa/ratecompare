"use client";

import { motion } from "framer-motion";
import { NewsCard } from "./news-card";
import type { NewsArticle } from "@/types";

interface NewsStripProps {
  articles: NewsArticle[];
}

export function NewsStrip({ articles }: NewsStripProps) {
  return (
    <section className="py-12 sm:py-16 bg-subtle/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="flex items-end justify-between mb-6"
        >
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-1">
              Financial News
            </h2>
            <p className="text-sm text-text-secondary">
              Stay informed on rates, regulation, and market movements
            </p>
          </div>
          <a
            href="/news"
            className="text-sm font-medium text-brand hover:opacity-80 transition-opacity hidden sm:block"
          >
            View all
          </a>
        </motion.div>

        {/* Horizontal scroll strip */}
        <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-2 -mx-4 px-4 sm:mx-0 sm:px-0">
          {articles.map((article, i) => (
            <NewsCard key={article.id} article={article} index={i} />
          ))}
          {/* Peek indicator for scrollability */}
          <div className="flex-shrink-0 w-4" aria-hidden />
        </div>

        <a
          href="/news"
          className="block text-center text-sm font-medium text-brand hover:opacity-80 transition-opacity mt-4 sm:hidden"
        >
          View all news
        </a>
      </div>
    </section>
  );
}
