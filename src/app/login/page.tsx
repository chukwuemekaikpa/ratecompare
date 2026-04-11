"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { login } from "@/app/actions/auth";
import { useAuth } from "@/components/providers/auth-provider";

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  const searchParams = useSearchParams();
  const { refresh } = useAuth();
  const redirectTo = searchParams.get("redirect") || "/";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData();
    formData.set("email", email);
    formData.set("password", password);

    const result = await login(formData);

    if (result.success) {
      await refresh();
      router.push(redirectTo);
    } else {
      setError(result.error || "Login failed");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-sm"
      >
        <Link href="/" className="flex items-center justify-center mb-8">
          <Image
            src="/mainlogo.png"
            alt="RateCompare"
            width={160}
            height={40}
            className="h-10 w-auto"
          />
        </Link>

        <div className="bg-card rounded-[14px] shadow-[var(--card-shadow)] border border-border p-6">
          <h1 className="text-xl font-semibold text-foreground text-center mb-1">
            Welcome back
          </h1>
          <p className="text-sm text-text-secondary text-center mb-6">
            Log in to access your comparisons
          </p>

          {error && (
            <div className="mb-4 p-3 rounded-[14px] bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 text-red-700 dark:text-red-400 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="block text-xs font-medium text-foreground mb-1">
                Email address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                className="w-full px-3 py-2.5 rounded-[14px] border border-border bg-background text-foreground text-sm placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand transition-colors min-h-[44px]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-foreground mb-1">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Your password"
                required
                className="w-full px-3 py-2.5 rounded-[14px] border border-border bg-background text-foreground text-sm placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand transition-colors min-h-[44px]"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full px-4 py-3 rounded-full bg-brand text-white text-sm font-medium transition-all duration-200 hover:opacity-90 active:scale-[0.98] disabled:opacity-60 min-h-[44px]"
            >
              {loading ? "Logging in..." : "Log In"}
            </button>
          </form>
        </div>

        <p className="text-sm text-text-secondary text-center mt-4">
          Don't have an account?{" "}
          <Link
            href={`/signup${redirectTo !== "/" ? `?redirect=${encodeURIComponent(redirectTo)}` : ""}`}
            className="text-brand font-medium hover:underline"
          >
            Sign up free
          </Link>
        </p>
      </motion.div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
