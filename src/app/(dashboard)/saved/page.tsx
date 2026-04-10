"use client";

import { motion } from "framer-motion";
import { Bookmark } from "lucide-react";
import Link from "next/link";

export default function SavedPage() {
  // TODO: Pull from user saved products via API
  const savedProducts: never[] = [];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
      <h1 className="text-xl sm:text-2xl font-bold text-foreground mb-1">
        Saved Products
      </h1>
      <p className="text-sm text-text-secondary mb-6">
        Your bookmarked financial products
      </p>

      {savedProducts.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-16 bg-subtle rounded-[14px] border border-border"
        >
          <div className="flex justify-center mb-4">
            <div className="w-14 h-14 rounded-full bg-brand-light flex items-center justify-center">
              <Bookmark size={24} className="text-brand" />
            </div>
          </div>
          <h2 className="text-lg font-semibold text-foreground mb-2">
            No saved products yet
          </h2>
          <p className="text-sm text-text-secondary mb-6 max-w-xs mx-auto">
            Browse and compare financial products, then save the ones that
            interest you
          </p>
          <Link
            href="/compare"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-brand text-white text-sm font-medium hover:opacity-90 transition-all min-h-[44px]"
          >
            Start Comparing
          </Link>
        </motion.div>
      ) : null}
    </div>
  );
}
