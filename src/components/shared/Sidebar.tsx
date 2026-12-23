"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  CalendarCheck,
  Car,
  CreditCard,
  LayoutDashboard,
  LogOut,
  Menu,
  PlusCircle,
  User,
  Users,
  X,
} from "lucide-react";
import { useState } from "react";
import { getSidebarItems } from "@/src/utils/getSidebarItems";
import { TRole } from "@/src/types";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import ThemeToggle from "@/src/components/shared/ThemeToggle";
import { cn } from "@/lib/utils";

const ICONS = {
  LayoutDashboard,
  Users,
  Car,
  CalendarCheck,
  CreditCard,
  User,
  PlusCircle,
} as const;

interface SidebarProps {
  userName?: string | null;
  userEmail?: string | null;
  userRole: TRole;
  pendingRequestsCount?: number;
}

export default function Sidebar({
  userName,
  userEmail,
  userRole,
  pendingRequestsCount = 0,
}: SidebarProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const items = getSidebarItems(userRole);

  const navContent = (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center justify-between border-b border-border px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <span className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Car className="size-4" />
          </span>
          <span className="text-lg">
            Drive<span className="text-primary">Grid</span>
          </span>
        </Link>
        <button
          type="button"
          className="md:hidden"
          onClick={() => setOpen(false)}
          aria-label="Close sidebar"
        >
          <X className="size-4" />
        </button>
      </div>

      <div className="border-b border-border px-6 py-4">
        <p className="truncate text-sm font-medium text-foreground">
          {userName || "Account"}
        </p>
        <p className="truncate text-xs text-muted-foreground">{userEmail}</p>
        <Badge variant="accent" className="mt-2">
          {userRole}
        </Badge>
      </div>

      <nav className="flex-1 space-y-1 p-4">
        {items.map((item) => {
          const Icon =
            item.icon && item.icon in ICONS
              ? ICONS[item.icon as keyof typeof ICONS]
              : LayoutDashboard;
          const isActive =
            item.url === "/dashboard"
              ? pathname === "/dashboard"
              : pathname.startsWith(item.url);
          const showRequestBadge =
            userRole === "OWNER" &&
            item.url === "/dashboard/owner/bookings" &&
            pendingRequestsCount > 0;

          return (
            <Link
              key={item.url}
              href={item.url}
              onClick={() => setOpen(false)}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-accent text-accent-foreground"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              )}
            >
              <Icon className="size-4 shrink-0" />
              <span className="flex-1">{item.title}</span>
              {showRequestBadge && (
                <span
                  aria-label={`${pendingRequestsCount} unresolved rental requests`}
                  className="inline-flex min-w-5 items-center justify-center rounded-full bg-primary px-1.5 py-0.5 text-[11px] leading-none font-semibold text-primary-foreground"
                >
                  {pendingRequestsCount > 99 ? "99+" : pendingRequestsCount}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="flex items-center gap-2 border-t border-border p-4">
        <Button
          variant="outline"
          size="sm"
          className="flex-1 justify-start"
          onClick={() => signOut({ callbackUrl: "/login" })}
        >
          <LogOut className="size-4" />
          Sign out
        </Button>
        <ThemeToggle />
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile top bar */}
      <div className="flex h-14 items-center justify-between border-b border-border bg-background px-4 md:hidden print:hidden">
        <Link href="/" className="font-semibold tracking-tight">
          Drive<span className="text-primary">Grid</span>
        </Link>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            className="relative inline-flex size-9 items-center justify-center rounded-md border border-border"
            onClick={() => setOpen(true)}
            aria-label="Open sidebar"
          >
            <Menu className="size-4" />
            {userRole === "OWNER" && pendingRequestsCount > 0 && (
              <span className="absolute -top-1 -right-1 flex size-4 items-center justify-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground">
                {pendingRequestsCount > 9 ? "9+" : pendingRequestsCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div className="fixed inset-0 bg-foreground/40" onClick={() => setOpen(false)} />
          <aside className="relative z-10 w-64 border-r border-border bg-background">
            {navContent}
          </aside>
        </div>
      )}

      {/* Desktop sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-border bg-background md:block print:hidden">
        <div className="sticky top-0 h-screen">{navContent}</div>
      </aside>
    </>
  );
}
