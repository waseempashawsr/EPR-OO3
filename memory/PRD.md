# TailorFlow ERP — Product Requirements Document

## Original Problem Statement
Build a HIGH-FIDELITY DEMO of an enterprise software called "TailorFlow ERP" — a clickable prototype for a premium bespoke tailoring ERP. React + Tailwind + shadcn/ui + Framer Motion + Recharts. UI, UX, navigation, and business workflow only. Realistic mock data. Design should feel like ₹50 lakh+ enterprise software (Stripe/Linear/Notion inspired) with dark charcoal sidebar, cream workspace, gold (#B68D40) accent, Playfair Display + Outfit typography.

## Architecture
- **Stack**: React 19 + CRA + Craco (`@/` alias), TailwindCSS, shadcn/ui, Framer Motion, React Router 7, Lucide, Recharts, Sonner (toasts)
- **State**: Context API (`AppContext.jsx`) with mock data seeded once from `mock/data.js`
- **Layout**: `AppShell` (Sidebar + main), fixed sidebar with 11 nav items, sticky glass Topbar
- **No backend** — pure clickable prototype
- **Fonts**: Playfair Display (display/numbers), Outfit (UI/body), JetBrains Mono (IDs/barcodes)

## User Personas
- **Store Owner (Rohan Malhotra)** — needs an at-a-glance dashboard, revenue, production pipeline
- **Sales Executive** — creates new orders via 6-step wizard, manages customer relationships
- **Master Tailor** — moves cards across Kanban stages, tracks workload
- **Fabric Curator** — manages fabric inventory, monitors low stock

## Core Requirements ✅ Delivered (03 Feb 2026)
- ✅ 11-item sidebar navigation with gold active indicator (Framer Motion layoutId)
- ✅ Dashboard: 6 KPI cards, revenue chart (dual-axis Area), production pipeline (horizontal bars), tailor workload, calendar widget, recent activity, upcoming deliveries table
- ✅ Customers: table for 200 mock customers, search, 4 segment filters, right-side drawer with 4 tabs (timeline/orders/measurements/payments)
- ✅ New Order 6-step wizard: Customer → Garment → Fabric → Measurements → Style → Review, with success modal
- ✅ Fabric Inventory: grid of 100 fabrics with stock meters, low-stock badges, brand + supplier filters
- ✅ Accessories: 12 accessory cards with icon, stock, price
- ✅ Measurements: 15-field form + body illustration + measurement history
- ✅ Style Configurator: 9 categories × 3-5 options each with images and live preview
- ✅ Production Kanban: 10 stages, cards with Reorder (Framer Motion), move-forward action
- ✅ Calendar: interactive month grid + day-detail events panel
- ✅ Reports: 5 charts (line, pie, bar) + top customers + tailor productivity
- ✅ Settings: 4 tabs (business/branch/taxes/theme) with save toast
- ✅ Mock data: 200 customers, 300 orders, 100 fabrics, 25 employees, 50 suppliers, 12 accessories, 30 activities

## What's Been Implemented (Feb 2026)
- All 11 pages functional at 100% test coverage
- Toaster notifications, drawer/modal overlays, staggered card animations
- data-testid on every interactive element for QA
- Custom body-diagram SVG for measurements page

## Prioritized Backlog (P0/P1/P2)
- **P1** — Invoice/receipt PDF preview from Review step
- **P1** — Split NewOrder.jsx into step components (currently 586 LOC)
- **P1** — Global search (Cmd+K) command palette
- **P2** — Explicit heights on Recharts ResponsiveContainer to silence console warnings
- **P2** — Route-not-found fallback (404 page)
- **P2** — Unique placeholder initials avatars for newly-added customers
- **P2** — Compute "Revenue MTD" from current-month orders (currently uses static multiplier)
- **P2** — WhatsApp/SMS notification simulator for order status
- **P2** — Multi-branch data isolation demo

## Next Tasks
- Await user review of the prototype
- Convert the wizard into modular step components once user approves UX
- Add PDF invoice preview + shareable order link for investor demo polish
