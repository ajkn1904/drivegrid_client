"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, ShieldCheck } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { cn } from "@/lib/utils";

interface Slide {
  id: number;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  ctaLabel: string;
  ctaHref: string;
}

const SLIDES: Slide[] = [
  {
    id: 1,
    eyebrow: "Verified Fleet Across Bangladesh",
    title: "Reliable cars and bikes for every journey.",
    description:
      "Browse inspected sedans, SUVs, and motorcycles with transparent daily rates and instant date reservation.",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1800&q=80",
    ctaLabel: "Browse Vehicles",
    ctaHref: "/vehicles",
  },
  {
    id: 2,
    eyebrow: "Conflict-Free Booking Engine",
    title: "Zero double-booking. Guaranteed dates.",
    description:
      "Every reservation runs inside a serializable PostgreSQL transaction so your pickup date is locked securely.",
    image:
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1800&q=80",
    ctaLabel: "Explore Cars",
    ctaHref: "/vehicles?type=CAR",
  },
  {
    id: 3,
    eyebrow: "City Rides & Highway Cruisers",
    title: "Hit the road on two wheels with ease.",
    description:
      "Choose from sport bikes, commuters, and touring cruisers with server-verified SSLCommerz checkout.",
    image:
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1800&q=80",
    ctaLabel: "Explore Bikes",
    ctaHref: "/vehicles?type=BIKE",
  },
];

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [paused]);

  const active = SLIDES[index];
  const goPrev = () => setIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  const goNext = () => setIndex((prev) => (prev + 1) % SLIDES.length);

  return (
    <section
      className="relative h-[520px] w-full overflow-hidden border-b border-border bg-slate-950 sm:h-[580px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={{ opacity: 0.2, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <Image
            src={active.image}
            alt={active.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-slate-950/65" />
        </motion.div>
      </AnimatePresence>

      {/* Slide Content */}
      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-4 sm:px-6 lg:px-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl space-y-6"
          >
            <span className="inline-flex items-center gap-2 rounded-md border border-blue-400/40 bg-blue-600/25 px-3 py-1 text-xs font-medium text-white backdrop-blur-xs">
              <ShieldCheck className="size-3.5 text-blue-400" />
              {active.eyebrow}
            </span>

            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {active.title}
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-slate-200">
              {active.description}
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <Button size="lg" asChild>
                <Link href={active.ctaHref}>
                  {active.ctaLabel}
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/40 bg-white/10 text-white hover:border-white hover:bg-white hover:text-slate-900"
                asChild
              >
                <Link href="/register">List Your Fleet</Link>
              </Button>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Bottom Controls */}
        <div className="absolute right-4 bottom-6 left-4 flex items-center justify-between sm:right-6 sm:left-6 lg:right-8 lg:left-8">
          <div className="flex items-center gap-2">
            {SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setIndex(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={cn(
                  "h-2 cursor-pointer rounded-full transition-all duration-300",
                  idx === index ? "w-8 bg-blue-500" : "w-2 bg-white/50 hover:bg-white"
                )}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous slide"
              className="flex size-9 cursor-pointer items-center justify-center rounded-md border border-white/30 bg-slate-950/50 text-white backdrop-blur-xs transition-colors hover:border-blue-500 hover:bg-blue-600"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next slide"
              className="flex size-9 cursor-pointer items-center justify-center rounded-md border border-white/30 bg-slate-950/50 text-white backdrop-blur-xs transition-colors hover:border-blue-500 hover:bg-blue-600"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
