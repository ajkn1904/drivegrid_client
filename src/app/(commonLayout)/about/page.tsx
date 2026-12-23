import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Users,
  Wallet,
} from "lucide-react";
import PageBanner from "@/src/components/shared/PageBanner";
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
} from "@/src/components/shared/MotionPrimitives";
import { Button } from "@/src/components/ui/button";

const STORY_HIGHLIGHTS = [
  "Verified car & bike owners with transparent pricing",
  "Serializable PostgreSQL transactions prevent double booking",
  "Server-to-server SSLCommerz payment verification",
  "Role-based dashboards for Customer, Owner, and Admin",
  "Downloadable PDF invoices for every paid reservation",
  "JWT + httpOnly cookie authentication with Google OAuth",
];

const WHY_ITEMS = [
  {
    icon: ShieldCheck,
    title: "Conflict-Free Booking",
    desc: "Every reservation executes inside a serializable PostgreSQL transaction so overlapping dates are rejected automatically.",
  },
  {
    icon: Wallet,
    title: "Safe & Verified Checkout",
    desc: "Amounts, transaction IDs, and gateway statuses are validated server-side before confirming any booking.",
  },
  {
    icon: Users,
    title: "Built for Every Role",
    desc: "Dedicated workflows for renters, fleet owners, and platform admins with strict server-side ownership checks.",
  },
];

const VALUES = [
  {
    title: "Reliability",
    desc: "Transparent daily rates, honest vehicle specifications, and real-time reservation availability without surprises.",
  },
  {
    title: "Security",
    desc: "Server-side validation with Zod, strict role-checking middleware, and httpOnly JWT sessions protect every action.",
  },
  {
    title: "Simplicity",
    desc: "Clean, distraction-free business UI that makes browsing, booking, approving, and invoicing effortless on any device.",
  },
];

export default function AboutPage() {
  return (
    <div>
      {/* Banner */}
      <PageBanner
        eyebrow="Trusted Mobility Platform"
        title="About DriveGrid"
        description="Making car and bike rentals across Bangladesh transparent, conflict-free, and engineered for reliability."
        imageUrl="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1800&q=80"
        imageAlt="Driver hands on steering wheel on open highway"
      >
        <Button size="lg" asChild>
          <Link href="/vehicles">
            Explore Vehicles
            <ArrowRight className="size-4" />
          </Link>
        </Button>
        <Button
          size="lg"
          variant="outline"
          className="border-background/40 bg-background/10 text-background hover:border-background hover:bg-background hover:text-foreground"
          asChild
        >
          <Link href="#our-story">Learn Our Story</Link>
        </Button>
      </PageBanner>

      <div className="mx-auto max-w-7xl space-y-24 px-4 py-20 sm:px-6 lg:px-8">
        {/* Hero Split + Floating Rating Card (mirrors Touriciouz) */}
        <section className="grid items-center gap-12 lg:grid-cols-2">
          <FadeIn direction="right" className="space-y-6">
            <span className="inline-flex items-center gap-2 rounded-md bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
              <span className="size-2 rounded-full bg-primary" />
              Engineered in 2026
            </span>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Where Every Ride Feels Effortless &amp; Verified
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground">
              We don&apos;t just list vehicles — we build a dependable booking system that
              protects both renters and fleet owners with accurate pricing, locked date
              ranges, and verified digital receipts.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild>
                <Link href="/vehicles">Browse Fleet</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/contact">Contact Support</Link>
              </Button>
            </div>
          </FadeIn>

          <FadeIn direction="left" className="relative">
            <div className="relative h-[380px] overflow-hidden rounded-xl border border-border shadow-md sm:h-[440px]">
              <Image
                src="https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1200&q=80"
                alt="DriveGrid SUV ready for highway trip"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>

            <div className="mt-4 rounded-lg border border-border bg-background p-5 shadow-md sm:absolute sm:-bottom-6 sm:-left-6 sm:mt-0 sm:w-64">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-md bg-accent text-primary">
                  <CheckCircle2 className="size-5" />
                </span>
                <div>
                  <p className="text-xl font-semibold text-foreground">4.9 / 5</p>
                  <p className="text-xs text-muted-foreground">Platform Target Rating</p>
                </div>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground italic">
                &ldquo;Smooth booking, verified payment, and instant PDF invoice.&rdquo;
              </p>
            </div>
          </FadeIn>
        </section>

        {/* Our Story Split */}
        <section id="our-story" className="grid items-center gap-12 lg:grid-cols-2">
          <FadeIn direction="right" className="relative order-2 lg:order-1">
            <div className="relative h-[400px] overflow-hidden rounded-xl border border-border shadow-md sm:h-[460px]">
              <Image
                src="https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1200&q=80"
                alt="Touring motorcycle ready for coastal ride"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </FadeIn>

          <FadeIn direction="left" className="order-1 space-y-6 lg:order-2">
            <span className="inline-block rounded-md bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
              OUR STORY
            </span>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground">
              From Idea to Full-Stack Mobility Platform
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground">
              Inspired by the workflow of{" "}
              <span className="font-semibold text-foreground">Touriciouz</span>, DriveGrid
              was designed to solve real rental booking problems: preventing overlapping
              dates, enforcing clean role permissions, and keeping payment verification
              strictly on the server.
            </p>
            <div className="space-y-3">
              {STORY_HIGHLIGHTS.map((item) => (
                <div key={item} className="flex items-center gap-3 text-sm text-foreground">
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-accent text-primary">
                    <CheckCircle2 className="size-3.5" />
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </FadeIn>
        </section>

        {/* Why DriveGrid */}
        <section className="space-y-10">
          <FadeIn className="text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-foreground">
              Why Rent With DriveGrid
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-muted-foreground">
              Thoughtful engineering behind every listing, reservation, and receipt.
            </p>
          </FadeIn>

          <StaggerContainer className="grid gap-6 md:grid-cols-3">
            {WHY_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem
                  key={item.title}
                  className="rounded-lg border border-border bg-secondary p-8 text-center transition-shadow hover:shadow-md"
                >
                  <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-accent text-primary">
                    <Icon className="size-6" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.desc}
                  </p>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </section>

        {/* Core Values */}
        <section className="space-y-8">
          <FadeIn className="text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-foreground">
              Our Core Values
            </h2>
          </FadeIn>
          <div className="mx-auto max-w-4xl divide-y divide-border rounded-lg border border-border bg-background">
            {VALUES.map((value, idx) => (
              <FadeIn key={value.title} delay={idx * 0.08} className="p-6 sm:p-8">
                <h3 className="text-xl font-semibold text-primary">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {value.desc}
                </p>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <FadeIn className="rounded-xl border border-border bg-secondary p-10 text-center sm:p-14">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Ready to book your next ride?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground">
            Explore verified cars and bikes or sign in with a demo account to experience
            every dashboard role.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button size="lg" asChild>
              <Link href="/vehicles">Browse Vehicles</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/login">Try Demo Login</Link>
            </Button>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
