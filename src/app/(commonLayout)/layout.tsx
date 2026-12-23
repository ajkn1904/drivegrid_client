import { ReactNode } from "react";
import Navbar from "@/src/components/shared/Navbar/Navbar";

export default function CommonLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-1">{children}</main>
    </div>
  );
}
