import { ReactNode } from "react";
import Navbar from "@/src/components/shared/Navbar/Navbar";

export default function CommonLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-1">{children}</main>
      <footer className="border-t border-border bg-secondary py-6 text-center text-sm text-muted-foreground">
        &copy; {new Date().getFullYear()} DriveGrid. All rights reserved.
      </footer>
    </div>
  );
}
