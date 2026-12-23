"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ReactNode } from "react";

interface PageBannerProps {
  eyebrow?: string;
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  children?: ReactNode;
}

export default function PageBanner({
  eyebrow,
  title,
  description,
  imageUrl,
  imageAlt,
  children,
}: PageBannerProps) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-slate-950">
      <Image
        src={imageUrl}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-35"
      />
      <div className="absolute inset-0 bg-slate-950/65" />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl space-y-4"
        >
          {eyebrow && (
            <span className="inline-flex items-center gap-2 rounded-md border border-blue-400/40 bg-blue-600/25 px-3 py-1 text-xs font-medium text-white">
              <span className="size-1.5 rounded-full bg-blue-400" />
              {eyebrow}
            </span>
          )}
          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
            {description}
          </p>
          {children && <div className="flex flex-wrap gap-3 pt-2">{children}</div>}
        </motion.div>
      </div>
    </section>
  );
}
