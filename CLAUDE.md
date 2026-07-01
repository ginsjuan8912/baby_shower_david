# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Start dev server at localhost:3000
npm run build     # Production build
npm run start     # Start production server
npm run lint      # Run ESLint
```

## Architecture

**Baby shower event site** for David Josué — a Next.js 16 / React 19 / TypeScript app with two primary pages:

### Pages

- **`/` (Home)** — Landing page with hero, event details, countdown timer, map, and RSVP button
- **`/regalos` (Gift Registry)** — Filterable gift list with reservation system gated by a Colombian cedula (ID number)

### Data Flow

Gifts are seeded in `lib/data/gifts.seed.ts` (110 items, 9 categories). At runtime, `lib/data-access.ts` handles all reads and mutations — it holds state in memory and attempts to persist to `data/state.json` on disk (that file is gitignored; safe for dev/Vercel preview).

API surface lives in `app/api/reservations/route.ts`:
- `GET ?cedula=` — fetch a user's reservation
- `POST` — reserve a gift
- `PATCH` — confirm purchase

The client-side state machine is in `components/registry/RegistryClient.tsx`, which orchestrates filters, the cedula gate modal (`CedulaGate.tsx`), and purchase confirmation.

### Planned Phase B

`lib/data-access.ts` is designed to be swapped for Firebase Admin SDK (Firestore). See `.env.local.example` for the required credentials. Until then, all state is in-process.

## Styling

Custom CSS variables defined in `app/globals.css`:

| Variable | Value | Use |
|---|---|---|
| `--bs-sky` | `#afd9e8` | Primary accent |
| `--bs-cream` | `#fdf8ee` | Page background |
| `--bs-gold` | `#d9a949` | Highlight / CTA |
| `--bs-navy` | `#2f6e94` | Text / dark accent |

Fonts: **Caveat** (script headings), **Baloo 2** (display), **Quicksand** (body). Loaded in `app/layout.tsx` via `next/font/google`.

Animations use **Framer Motion**. Tailwind CSS 4 handles utilities. Notable custom classes: `.torn-card`, `.paper-grain`, `.glow-pulse`.

## Key Details

- RSVP goes to WhatsApp number `573142656583` (configured in `lib/whatsapp.ts`)
- Party date: **July 19** at 3 PM (used by `CountdownTimer.tsx`)
- TypeScript path alias `@/*` maps to the project root
