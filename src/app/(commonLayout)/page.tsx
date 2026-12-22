import Link from "next/link";
import { ArrowRight, CalendarCheck, ShieldCheck, Wallet } from "lucide-react";
import { getAllVehicles } from "@/src/services/vehicle/vehicleService";
import VehicleCard from "@/src/components/modules/vehicles/VehicleCard";
import { Button } from "@/src/components/ui/button";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let featuredVehicles: Awaited<ReturnType<typeof getAllVehicles>>["data"] = [];
  try {
    const res = await getAllVehicles({ limit: "3", isAvailable: "true" });
    featuredVehicles = res.data;
  } catch {
    featuredVehicles = [];
  }

  return (
    <div>
      {/* Hero */}
      <section className="border-b border-border bg-secondary">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-6">
            <span className="inline-block rounded-md bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
              Trusted Car &amp; Bike Rental Platform
            </span>
            <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              Reliable rides for every journey across Bangladesh.
            </h1>
            <p className="text-base leading-relaxed text-muted-foreground">
              Browse verified cars and bikes, reserve exact dates with zero double-booking,
              and pay securely online with SSLCommerz.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button size="lg" asChild>
                <Link href="/vehicles">
                  Browse Vehicles
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/register">List Your Fleet</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Value props */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-lg border border-border bg-background p-6">
            <CalendarCheck className="size-5 text-primary" />
            <h2 className="mt-3 text-base font-semibold text-foreground">
              Real-time Availability
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              PostgreSQL date-overlap validation guarantees no two customers book the same
              vehicle on overlapping dates.
            </p>
          </div>
          <div className="rounded-lg border border-border bg-background p-6">
            <Wallet className="size-5 text-primary" />
            <h2 className="mt-3 text-base font-semibold text-foreground">
              Verified Online Payments
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Every payment is validated server-side with SSLCommerz before confirming your
              reservation.
            </p>
          </div>
          <div className="rounded-lg border border-border bg-background p-6">
            <ShieldCheck className="size-5 text-primary" />
            <h2 className="mt-3 text-base font-semibold text-foreground">
              Role-Based Dashboards
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Dedicated workspaces for Customers, Vehicle Owners, and Admins with strict JWT
              and ownership checks.
            </p>
          </div>
        </div>
      </section>

      {/* Featured vehicles */}
      <section className="border-t border-border bg-secondary/40 py-14">
        <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                Featured Fleet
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
          </div>

          {featuredVehicles.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featuredVehicles.map((vehicle) => (
                <VehicleCard key={vehicle.id} vehicle={vehicle} />
              ))}
            </div>
          ) : (
            <div className="rounded-lg border border-border bg-background p-8 text-center text-sm text-muted-foreground">
              Start the backend server and run the seed script to display featured vehicles.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
