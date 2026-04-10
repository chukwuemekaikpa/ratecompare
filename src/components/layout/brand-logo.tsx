"use client";

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  className?: string;
  href?: string;
}

const sizes = {
  sm: { img: { w: 28, h: 28 }, text: "text-sm" },
  md: { img: { w: 32, h: 32 }, text: "text-base" },
  lg: { img: { w: 36, h: 36 }, text: "text-lg" },
};

export function BrandLogo({
  size = "md",
  showText = true,
  className,
  href = "/",
}: BrandLogoProps) {
  const s = sizes[size];

  const content = (
    <div className={cn("flex items-center gap-2", className)}>
      <Image
        src="/mainlogo.png"
        alt="RateCompare"
        width={s.img.w}
        height={s.img.h}
        className="h-auto w-auto"
        style={{ width: s.img.w, height: s.img.h }}
        priority
      />
      {showText && (
        <span className={cn("font-bold tracking-tight", s.text)}>
          <span className="text-brand">Rate</span>
          <span className="text-foreground">Compare</span>
        </span>
      )}
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="flex items-center flex-shrink-0">
        {content}
      </Link>
    );
  }

  return content;
}
