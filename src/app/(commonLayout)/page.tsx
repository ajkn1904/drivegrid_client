export default function HomePage() {
  return (
    <section className="mx-auto flex max-w-7xl flex-col items-start gap-6 px-4 py-20 sm:px-6 lg:px-8">
      <span className="rounded-md bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
        Project structure ready
      </span>
      <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
        DriveGrid — Car &amp; Bike Rental Platform
      </h1>
      <p className="max-w-xl text-base text-muted-foreground">
        Frontend and backend architectures are initialized and ready for incremental feature
        development: authentication, vehicle CRUD, date-range booking, SSLCommerz payments, and
        role-based dashboards.
      </p>
    </section>
  );
}
