# DriveGrid Client

Frontend for **DriveGrid** — a full-stack Car & Bike Rental platform built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, shadcn/ui, and NextAuth.

## Design Rules

Strict 3-color business palette:
- **White** (`#FFFFFF` / `#F8FAFC` neutral surface)
- **Slate Charcoal** (`#0F172A` primary ink)
- **Royal Blue** (`#1D4ED8` single accent)

## Folder Structure

```text
drivegrid_client/
├── lib/utils.ts               # shadcn cn() helper
├── components.json            # shadcn/ui config
└── src/
    ├── app/
    │   ├── api/auth/[...nextauth]/
    │   ├── (commonLayout)/    # Public site, auth, vehicles listing & details
    │   ├── (dashboardLayout)/ # Role-based dashboards (admin, owner, customer)
    │   └── payment/           # SSLCommerz callback, success, fail, cancel
    ├── components/
    │   ├── modules/           # Domain components (auth, home, vehicles, bookings, dashboard, reviews)
    │   ├── shared/            # Navbar, Sidebar & role sidebarMenu configs
    │   └── ui/                # shadcn/ui primitives
    ├── hooks/                 # Custom React hooks
    ├── providers/             # AuthProvider (SessionProvider)
    ├── services/              # API client & server action modules
    ├── styles/                # Supplemental stylesheets
    ├── types/                 # Shared TS enums & interfaces
    ├── utils/                 # server-fetch, sidebar resolver, helpers
    └── zodValidations/        # Client-side Zod validation schemas
```
