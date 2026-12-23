import Link from "next/link";
import { ArrowRight, CalendarCheck, ShieldCheck, Wallet } from "lucide-react";
import { getAllVehicles } from "@/src/services/vehicle/vehicleService";
import HeroCarousel from "@/src/components/modules/home/HeroCarousel";
import VehicleCard from "@/src/components/modules/vehicles/VehicleCard";
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
} from "@/src/components/shared/MotionPrimitives";
import { Button } from "@/src/components/ui/button";

export const dynamic = "force-dynamic";

const HIGHLIGHTS = [
  {
    icon: CalendarCheck,
    title: "Real-time Availability",
    description:
      "PostgreSQL date-overlap validation guarantees no two customers book the same vehicle on overlapping dates.",
  },
  {
    icon: Wallet,
    title: "Verified Online Payments",
    description:
      "Every payment is validated server-side with SSLCommerz before confirming your reservation.",
  },
  {
    icon: ShieldCheck,
    title: "Role-Based Dashboards",
    description:
      "Dedicated workspaces for Customers, Vehicle Owners, and Admins with strict JWT and ownership checks.",
  },
];

export default async function HomePage() {
  let featuredVehicles: Awaited<ReturnType<typeof getAllVehicles>>["data"] = [];
  try {
    const res = await getAllVehicles({ limit: "6", isAvailable: "true" });
    featuredVehicles = res.data;
  } catch {
    featuredVehicles = [];
  }

  return (
    <div>
      {/* Animated Hero Carousel */}
      <HeroCarousel />

      {/* Value Props */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <FadeIn className="mb-10 max-w-xl space-y-2">
          <span className="text-xs font-semibold tracking-wider text-primary uppercase">
            Why DriveGrid
          </span>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Built for transparent, reliable rentals.
          </h2>
        </FadeIn>

        <StaggerContainer className="grid gap-6 md:grid-cols-3">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <StaggerItem
                key={item.title}
                className="rounded-lg border border-border bg-background p-6 transition-shadow hover:shadow-md"
              >
                <span className="flex size-10 items-center justify-center rounded-md bg-accent text-primary">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-4 text-base font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </section>

      {/* Featured Vehicles */}
      <section className="border-t border-border bg-secondary/50 py-16">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          <FadeIn className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-semibold tracking-wider text-primary uppercase">
                Live Fleet
              </span>
              <h2 className="mt-1 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Featured Vehicles
              </h2>
              <p className="text-sm text-muted-foreground">
                Recently listed cars and bikes ready for immediate pickup.
              </p>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link href="/vehicles">
                View all vehicles
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </FadeIn>

          {featuredVehicles.length > 0 ? (
            <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featuredVehicles.map((vehicle) => (
                <StaggerItem key={vehicle.id}>
                  <VehicleCard vehicle={vehicle} />
                </StaggerItem>
              ))}
            </StaggerContainer>
          ) : (
            <div className="rounded-lg border border-border bg-background p-8 text-center text-sm text-muted-foreground">
              Start the backend server and run the seed script to display featured vehicles.
            </div>
          )}
        </div>
      </section>

      {/* Stats / CTA Band */}
      <section className="border-t border-border bg-slate-950 text-slate-50">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-16 sm:px-6 md:grid-cols-2 lg:px-8">
          <FadeIn direction="right" className="space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Own a car or bike? Turn idle days into verified income.
            </h2>
            <p className="max-w-lg text-sm leading-relaxed text-slate-300">
              List your fleet in minutes, control pricing and availability, and approve
              bookings only after SSLCommerz confirms payment server-side.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button size="lg" asChild>
                <Link href="/register">
                  Become a Fleet Owner
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-slate-600 bg-transparent text-white hover:border-white hover:bg-white hover:text-slate-900"
                asChild
              >
                <Link href="/about">Learn About Us</Link>
              </Button>
            </div>
          </FadeIn>

          <FadeIn direction="left" className="grid grid-cols-2 gap-4">
            {[
              { label: "Booking Guarantee", value: "0%" , note: "Double-booking rate" },
              { label: "Coverage", value: "4+", note: "Major cities" },
              { label: "Payment Verification", value: "100%", note: "Server-validated" },
              { label: "User Roles", value: "3", note: "Customer, Owner, Admin" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-lg border border-slate-800 bg-slate-900/60 p-5"
              >
                <p className="text-2xl font-semibold text-white">{stat.value}</p>
                <p className="mt-1 text-xs font-medium text-slate-200">{stat.label}</p>
                <p className="text-[11px] text-slate-400">{stat.note}</p>
              </div>
            ))}
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
