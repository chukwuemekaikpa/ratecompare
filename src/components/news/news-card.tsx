"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { cn, timeAgo } from "@/lib/utils";
import type { NewsArticle } from "@/types";

interface NewsCardProps {
  article: NewsArticle;
  index?: number;
  className?: string;
}

const categoryColors: Record<string, string> = {
  Policy: "bg-purple-100 text-purple-800 dark:bg-purple-950/40 dark:text-purple-400",
  Rates: "bg-green-100 text-green-800 dark:bg-green-950/40 dark:text-green-400",
  Regulation: "bg-blue-100 text-blue-800 dark:bg-blue-950/40 dark:text-blue-400",
  Market: "bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-400",
};

export function NewsCard({ article, index = 0, className }: NewsCardProps) {
  const hasContent = article.content && article.content.trim().length > 0;
  const href = hasContent
    ? `/news/${article.slug}`
    : article.externalUrl || `/news/${article.slug}`;
  const isExternal = !hasContent && !!article.externalUrl;

  const card = (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08, ease: "easeOut" }}
      className={cn(
        "flex-shrink-0 w-[280px] bg-card rounded-[14px] p-4",
        "shadow-[var(--card-shadow)] hover:shadow-[var(--card-shadow-hover)]",
        "border border-border transition-shadow duration-300 cursor-pointer",
        className
      )}
    >
      <div className="flex items-center gap-2 mb-3">
        <span
          className={cn(
            "text-[10px] font-semibold px-2 py-0.5 rounded-full uppercase tracking-wider",
            categoryColors[article.categoryTag] || "bg-gray-100 text-gray-700"
          )}
        >
          {article.categoryTag}
        </span>
        <span className="text-[11px] text-text-secondary">
          {article.readTimeMinutes} min read
        </span>
      </div>

      <h3 className="text-sm font-semibold text-foreground leading-snug mb-2 line-clamp-2">
        {article.title}
      </h3>

      <p className="text-xs text-text-secondary leading-relaxed line-clamp-2 mb-3">
        {article.excerpt}
      </p>

      <div className="flex items-center justify-between">
        <span className="text-[11px] text-text-secondary">{article.source}</span>
        <span className="text-[11px] text-text-secondary">
          {timeAgo(article.publishedAt)}
        </span>
      </div>
    </motion.article>
  );

  if (isExternal) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer">
        {card}
      </a>
    );
  }

  return <Link href={href}>{card}</Link>;
}
