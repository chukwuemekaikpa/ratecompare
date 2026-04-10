"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/providers/theme-provider";
import { SearchBar } from "./search-bar";
import { BrandLogo } from "./brand-logo";
import { Sun, Moon, Menu, X } from "lucide-react";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo */}
          <BrandLogo size="md" />

          {/* Search bar - centered */}
          <SearchBar className="flex-1 max-w-md hidden sm:block" />

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-4 flex-shrink-0">
            <Link
              href="/how-we-score"
              className="text-sm text-text-secondary hover:text-foreground transition-colors"
            >
              How We Score
            </Link>
            <Link
              href="/news"
              className="text-sm text-text-secondary hover:text-foreground transition-colors"
            >
              News
            </Link>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-subtle transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label="Toggle theme"
            >
              {resolvedTheme === "dark" ? (
                <Sun size={18} />
              ) : (
                <Moon size={18} />
              )}
            </button>
            <Link
              href="/signup"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-brand text-white text-sm font-medium transition-all duration-200 hover:opacity-90 active:scale-[0.98] min-h-[44px]"
            >
              Sign Up Free
            </Link>
          </nav>

          {/* Mobile controls */}
          <div className="flex items-center gap-1 md:hidden flex-shrink-0">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-subtle transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label="Toggle theme"
            >
              {resolvedTheme === "dark" ? (
                <Sun size={18} />
              ) : (
                <Moon size={18} />
              )}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-full hover:bg-subtle transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile search bar */}
        <div className="sm:hidden pb-3">
          <SearchBar />
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-t border-border bg-background overflow-hidden"
          >
            <div className="px-4 py-4 space-y-3">
              <Link
                href="/how-we-score"
                className="block py-2 text-sm text-text-secondary hover:text-foreground"
                onClick={() => setMobileMenuOpen(false)}
              >
                How We Score
              </Link>
              <Link
                href="/news"
                className="block py-2 text-sm text-text-secondary hover:text-foreground"
                onClick={() => setMobileMenuOpen(false)}
              >
                News
              </Link>
              <Link
                href="/signup"
                className="block w-full text-center py-3 rounded-full bg-brand text-white text-sm font-medium min-h-[44px]"
                onClick={() => setMobileMenuOpen(false)}
              >
                Sign Up Free
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
