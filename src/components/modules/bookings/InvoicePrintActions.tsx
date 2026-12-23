"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft, Printer } from "lucide-react";
import { Button } from "@/src/components/ui/button";

export default function InvoicePrintActions() {
  const router = useRouter();

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
      <Button variant="outline" size="sm" onClick={() => router.back()}>
        <ArrowLeft className="size-4" />
        Back
      </Button>
      <Button size="sm" onClick={() => window.print()}>
        <Printer className="size-4" />
        Download PDF / Print Invoice
      </Button>
    </div>
  );
}
