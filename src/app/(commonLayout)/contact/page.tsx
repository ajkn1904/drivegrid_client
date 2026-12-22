import { Mail, MapPin, Phone } from "lucide-react";

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-4xl space-y-8 px-4 py-16 sm:px-6 lg:px-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">Contact</h1>
        <p className="text-sm text-muted-foreground">
          Questions about fleet onboarding or a reservation? Reach the DriveGrid team.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-lg border border-border bg-secondary p-5">
          <Mail className="size-5 text-primary" />
          <p className="mt-3 text-sm font-medium text-foreground">Email</p>
          <p className="text-xs text-muted-foreground">support@drivegrid.com</p>
        </div>
        <div className="rounded-lg border border-border bg-secondary p-5">
          <Phone className="size-5 text-primary" />
          <p className="mt-3 text-sm font-medium text-foreground">Phone</p>
          <p className="text-xs text-muted-foreground">+880 1700-000000</p>
        </div>
        <div className="rounded-lg border border-border bg-secondary p-5">
          <MapPin className="size-5 text-primary" />
          <p className="mt-3 text-sm font-medium text-foreground">Office</p>
          <p className="text-xs text-muted-foreground">Banani Road 11, Dhaka</p>
        </div>
      </div>
    </section>
  );
}
