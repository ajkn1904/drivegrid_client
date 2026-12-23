import Image from "next/image";
import { Suspense } from "react";
import LoginForm from "@/src/components/modules/auth/LoginForm";

export default function LoginPage() {
  return (
    <section className="relative flex min-h-[calc(100vh-4rem)] w-full items-center overflow-hidden bg-slate-950">
      <Image
        src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1800&q=80"
        alt="Sports car on scenic road"
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-55"
      />
      <div className="absolute inset-0 bg-slate-950/50" />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-center px-4 py-12 sm:px-6 lg:justify-between lg:px-8">
        <div className="hidden max-w-md space-y-4 text-white lg:block">
          <span className="inline-block rounded-md border border-blue-400/50 bg-blue-600/25 px-3 py-1 text-xs font-medium">
            DriveGrid Access
          </span>
          <h1 className="text-4xl font-semibold tracking-tight">
            One platform for renters, owners &amp; admins.
          </h1>
          <p className="text-sm leading-relaxed text-slate-200">
            Use the quick demo buttons on the right to explore Customer booking, Owner
            fleet management, or Admin moderation right away.
          </p>
        </div>

        <Suspense
          fallback={
            <div className="h-[520px] w-full max-w-md animate-pulse rounded-lg bg-white/15" />
          }
        >
          <LoginForm />
        </Suspense>
      </div>
    </section>
  );
}
