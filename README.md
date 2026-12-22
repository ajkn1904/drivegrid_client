# DriveGrid Client

Frontend for **DriveGrid** — a full-stack Car & Bike Rental platform built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, shadcn/ui, NextAuth v4, React Hook Form, and Zod 4.

## Problem Statement

DriveGrid replaces error-prone manual vehicle rentals with a transparent catalog, conflict-free date booking, SSLCommerz online checkout, and dedicated role dashboards.

## Roles & Features

- **Customer:** Browse/search/filter/sort/paginate vehicles, inspect reserved date ranges, book & pay online, view booking & payment history, update profile.
- **Owner:** Create/edit/delete own vehicles, toggle availability, approve paid reservations, mark trips completed, track fleet earnings.
- **Admin:** Platform KPIs + booking status chart, manage users (change role, block/unblock), manage all vehicles & bookings, inspect all verified payments & revenue.

## Design System (Strict 3-Color Business Palette)

- **White / Light Slate** (`#FFFFFF` / `#F8FAFC`) — surfaces and cards
- **Slate Charcoal** (`#0F172A`) — primary typography and dark accents
- **Royal Blue** (`#1D4ED8`) — single interactive accent

## Where the JWT Is Stored & Why

- NextAuth stores the session JWT inside an **`httpOnly` cookie** (`next-auth.session-token` — `Secure` and `SameSite` configured for production).
- The Express API also issues `httpOnly` `accessToken`/`refreshToken` cookies and accepts `Authorization: Bearer <token>` headers.
- Storing tokens in `httpOnly` cookies prevents JavaScript (`document.cookie` / XSS scripts) from reading or exfiltrating credentials while keeping private routes protected across page reloads via `src/proxy.ts`.

## Key Design Decision

- **Server-side route protection (`src/proxy.ts`) + Server Component session checks:** Redirects unauthenticated visitors to `/login?callbackUrl=<original-path>` so reloading or opening any private dashboard URL returns the user to their intended page after login, and enforces role-scoped prefixes (`/dashboard/admin`, `/dashboard/owner`, `/dashboard/customer`) before rendering.
- **URL-driven filtering & pagination:** Search, city, type, transmission, price bounds, sort, and page live in URL search params so `/vehicles` is shareable, bookmarkable, and fetched directly on the server.

## Demo Accounts

- **Admin:** `admin@drivegrid.com` / `Admin@1234`
- **Owner:** `owner@drivegrid.com` / `Owner@1234`
- **Customer:** `customer@drivegrid.com` / `Customer@1234`

## Setup

```bash
cp .env.example .env
npm install
npm run dev
```

## Live Links

- Frontend URL: `<add deployed client URL>`
- Backend API URL: `<add deployed server URL>`
