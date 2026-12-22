const faqs = [
  {
    q: "How does DriveGrid prevent double booking?",
    a: "Every booking runs inside a PostgreSQL Serializable transaction checking whether any active reservation overlaps your requested dates.",
  },
  {
    q: "When is my booking confirmed?",
    a: "Bookings start as PENDING. Once SSLCommerz confirms the transaction server-to-server, status becomes PAID and the owner can mark it APPROVED.",
  },
  {
    q: "Can I list my own car or bike?",
    a: "Yes. Register as a Vehicle Owner to add, edit, pause, or manage rental requests from your dashboard.",
  },
];

export default function FaqPage() {
  return (
    <section className="mx-auto max-w-3xl space-y-8 px-4 py-16 sm:px-6 lg:px-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">
          Frequently Asked Questions
        </h1>
        <p className="text-sm text-muted-foreground">
          Key details about rentals, payments, and fleet hosting.
        </p>
      </div>

      <div className="space-y-4">
        {faqs.map((item) => (
          <div key={item.q} className="rounded-lg border border-border bg-background p-5">
            <h2 className="text-sm font-semibold text-foreground">{item.q}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{item.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
