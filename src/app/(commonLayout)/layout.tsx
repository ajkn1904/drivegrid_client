import { ReactNode } from "react";

export default function CommonLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="border-b border-border bg-background">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <span className="text-lg font-semibold tracking-tight text-foreground">
            Drive<span className="text-primary">Grid</span>
          </span>
          <span className="text-sm text-muted-foreground">Car &amp; Bike Rental</span>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t border-border bg-secondary py-6 text-center text-sm text-muted-foreground">
        &copy; {new Date().getFullYear()} DriveGrid. All rights reserved.
      </footer>
    </div>
  );
}
