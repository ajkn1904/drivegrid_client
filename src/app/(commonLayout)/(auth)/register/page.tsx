import { Suspense } from "react";
import RegisterForm from "@/src/components/modules/auth/RegisterForm";

export default function RegisterPage() {
  return (
    <section className="flex min-h-[calc(100vh-10rem)] items-center justify-center px-4 py-12">
      <Suspense
        fallback={
          <div className="h-[560px] w-full max-w-md animate-pulse rounded-lg bg-secondary" />
        }
      >
        <RegisterForm />
      </Suspense>
    </section>
  );
}
