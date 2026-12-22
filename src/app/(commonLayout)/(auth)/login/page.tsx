import { Suspense } from "react";
import LoginForm from "@/src/components/modules/auth/LoginForm";

export default function LoginPage() {
  return (
    <section className="flex min-h-[calc(100vh-10rem)] items-center justify-center px-4 py-12">
      <Suspense
        fallback={
          <div className="h-96 w-full max-w-md animate-pulse rounded-lg border border-border bg-secondary" />
        }
      >
        <LoginForm />
      </Suspense>
    </section>
  );
}
