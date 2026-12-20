# Umakant Bangle Store — E-Commerce Web App & Store ERP

A fast, installable **Progressive Web App (PWA) E-Commerce Storefront & Role-Based Store ERP** built with **Vanilla JavaScript, compiled Tailwind CSS, Google Sheets (Database), and Google Apps Script (REST API)**.

---

## Key Features

### E-Commerce Storefront (Customers)
- **Fast Caching Architecture:** Stale-While-Revalidate instant load (`localStorage`) + server-side `CacheService` RAM cache
- **Top 6 Featured Initial Grid:** Compact responsive layout with `View All / Load More` pagination
- **Multi-Color Swatches & Color-Matched Photos:** Instant image, shade label, price & stock updates
- **Bangle Size Selector & On-Screen Ring Ruler:** Indian sizes `2-2` to `2-10` with ATM-card width calibration (`85.6 mm`)
- **Bridal / Festive Bangle Set Builder:** Mix & match 2 items (`10% OFF`) or 3 items (`15% OFF`) auto combo discount
- **Smart Search:** Bengali/Hinglish aliases & typo-tolerant fuzzy matching
- **Instagram Story / WhatsApp Status Poster Generator:** 1-click `1080×1920` branded PNG export
- **Dynamic UPI QR Checkout & COD:** Exact-amount QR code (`upi://pay?...`) + UTR entry + WhatsApp order confirmation
- **Full Customer Account Portal:** Live 5-step order tracker, `Reorder Exact Colors`, cancel `PLACED` orders, wishlist sync, saved addresses CRUD, profile/password security, and A4 Tax Invoice print
- **Installable PWA:** Service Worker offline support, PNG icons (`192px` / `512px`), splash screen & install prompt

### Store ERP & Operations (RBAC Protected)
- **Strict Role-Based Access Control (RBAC):** `GUEST`, `CUSTOMER`, `STAFF`, `MANAGER`, and `ADMIN` enforced server-side & client-side
- **Executive Dashboard:** KPI metrics, category revenue chart & **`ADMIN`-only Daily/Monthly Profit Calculator**
- **Orders & Fulfillment:** Variant-aware packing view, forward-only `STAFF` progression, 1-click **`Mark Paid`**, A4 Tax Invoices & Packing Slips
- **Products & Bulk Tools:** Dynamic Color Variants Builder, **Bulk CSV Product Import** (auto-merges multi-color variants), and inline **Bulk Stock Update Sheet**
- **Hero Slider CMS:** 1-click `★ Hero` promote from any existing product
- **GST & Sales CSV Export (`ADMIN`):** Intra-state CGST/SGST vs inter-state IGST split + UPI vs COD summary
- **VIP / Repeat Customer Directory:** Auto-tagged `VIP`, `REPEAT`, and `NEW` badges + WhatsApp appreciation links
- **Users, Audit Logs & Dynamic Logo Sync:** Salted SHA-256 hashing for passwords & staff PINs, formula-injection sanitization, and live `logo_url` sync

---

## Demo Credentials
- **Customer:** `ananya@demo.com` / `demo1234`
- **Admin ERP:** `admin` / `1234`
- **Manager ERP:** `manager` / `2222`
- **Staff Dispatch:** `staff` / `3333`
*(Change default PINs/passwords immediately after going live.)*

---

## License
Private / Commercial Storefront — **Umakant Bangle Store** • Made by [itsairamkumar.com](https://itsairamkumar.com).
