import { ShieldCheck, Users, Wallet } from "lucide-react";

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-4xl space-y-8 px-4 py-16 sm:px-6 lg:px-8">
      <div className="space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">
          About DriveGrid
        </h1>
        <p className="text-base leading-relaxed text-muted-foreground">
          DriveGrid connects verified car and bike owners with customers looking for
          transparent daily rentals. Built with strict server-side availability checks,
          role-based dashboards, and verified SSLCommerz online payments.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-3">
        <div className="rounded-lg border border-border bg-secondary p-5">
          <ShieldCheck className="size-5 text-primary" />
          <h2 className="mt-3 text-sm font-semibold text-foreground">
            Conflict-Free Booking
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Every reservation executes inside a serializable PostgreSQL transaction.
          </p>
        </div>
        <div className="rounded-lg border border-border bg-secondary p-5">
          <Wallet className="size-5 text-primary" />
          <h2 className="mt-3 text-sm font-semibold text-foreground">
            Verified Checkout
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Amounts and payment IDs are validated server-to-server before confirmation.
          </p>
        </div>
        <div className="rounded-lg border border-border bg-secondary p-5">
          <Users className="size-5 text-primary" />
          <h2 className="mt-3 text-sm font-semibold text-foreground">
            Three Clear Roles
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Dedicated Customer, Vehicle Owner, and Admin workflows.
          </p>
        </div>
      </div>
    </section>
  );
}
