# DriveGrid Client

Frontend for **DriveGrid** — a full-stack Car & Bike Rental platform built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, shadcn/ui, Framer Motion, NextAuth v4, React Hook Form, and Zod 4.

## Problem Statement

DriveGrid replaces manual vehicle rentals with a transparent catalog, conflict-free date booking, SSLCommerz online checkout, automatic refund tracking on cancellation, printable PDF invoices, and dedicated role dashboards.

## Roles & Features

- **Customer:** Browse/search/filter/sort/paginate vehicles (numbered pagination `1, 2, 3 ... last`), book with full-click date pickers, pay online, cancel paid rides (marked `REFUNDED`), download PDF invoices, submit 1–5 star reviews on completed trips, upload profile photo.
- **Owner:** Create/edit/delete own vehicles with multi-image drag-and-drop uploader, toggle availability, see live unresolved **Rental Requests** badge count in the sidebar, approve paid reservations, mark trips completed, track earnings.
- **Admin:** Live platform KPIs + status bar chart, manage users (change role, block/unblock), manage all vehicles & bookings, inspect all verified payments & revenue.

## Design System

- **Strict 3-color business palette:** White (`#FFFFFF` / `#F8FAFC`), Slate Charcoal (`#0F172A`), Royal Blue (`#1D4ED8`) — golden stars reserved exclusively for review ratings (outlined when unreviewed, filled once rated).
- **Light / Dark Mode:** shadcn `Sun`/`Moon` icon toggle persisted in `localStorage` (**default: light mode**).
- **Motion & UX:** Framer Motion hero carousel, page banners, staggered card reveals, interactive button feedback, password visibility toggles, full-click native date inputs, and centered forms.

## Where the JWT Is Stored & Why

- NextAuth stores the session JWT inside an **`httpOnly` cookie** (`next-auth.session-token` with `Secure`/`SameSite` settings for production).
- The Express API also issues `httpOnly` `accessToken`/`refreshToken` cookies and accepts `Authorization: Bearer <token>` headers.
- Storing tokens in `httpOnly` cookies prevents JavaScript (`document.cookie` / XSS scripts) from reading or stealing credentials while protecting private routes across reloads via `src/proxy.ts`.

## Key Design Decisions

- **Server-side route protection (`src/proxy.ts`):** Redirects unauthenticated visitors to `/login?callbackUrl=<original-path>` so reloading or visiting any private URL returns the user to their intended page after login, and blocks cross-role dashboard access before rendering.
- **URL-driven filtering & pagination:** Search, city, type, transmission, price bounds, sort, and page live in URL search params and key the animated result container so every filter, reset, and page transition renders immediately without manual reloads.

## Demo Accounts (Click-to-Fill on `/login`)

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

- Frontend URL: `https://drivegrid-client.vercel.app`
- Backend API URL: `https://drivegrid-server.vercel.app/api`
