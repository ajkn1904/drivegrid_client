import { ReactNode } from "react";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-secondary text-foreground">
      <aside className="hidden w-64 border-r border-border bg-background p-6 md:block">
        <div className="text-lg font-semibold tracking-tight">
          Drive<span className="text-primary">Grid</span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">Role-based Dashboard</p>
      </aside>
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
