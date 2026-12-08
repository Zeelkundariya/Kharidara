# Kharidara

A full-stack Indian e-commerce application built with **Next.js 16 App Router**, **TypeScript**, **Tailwind CSS v4**, **MongoDB/Mongoose**, **Auth.js**, **React Hook Form**, and **Zod**.

It features a warm editorial storefront styled with a Deep Royal Mulberry (`#4A1525`), Warm Tuscan Apricot (`#E0876A`), and Soft Pearl Cream (`#FAF7F5`) palette alongside a role-protected Admin Dashboard.

---

## Features

- **19-Product Indian Catalog (`₹` INR):** Curated Indian brands across electronics, fashion, accessories, home, and sports with studio product photography (`public/images/products/`), search, category/subcategory filters, 60-second ISR product listing, and SSG + ISR product detail pages.
- **Product Detail Experience:** Variant selection, quantity picker, live stock verification (`/api/products/[id]`), and `Suspense`-streamed related products.
- **Persistent Cart & Checkout:** Guest cart persisted in `localStorage` (`useCart` hook), live cart count badge in the navbar, free shipping above `₹999` (`₹79` below), and authenticated checkout saving orders to MongoDB.
- **Auth.js Credentials Authentication:** `@gmail.com` customer registration (`POST /api/auth/register`), split-screen Customer/Administrator sign-in, `bcryptjs` password hashing, and JWT sessions.
- **Customer Profile & Order History:** Protected `/dashboard` showing profile details, inline display name updates (`PATCH /api/profile`), and user-owned order history.
- **Admin Dashboard:** Role-protected `/admin` and `/admin/orders` for product CRUD (Server Actions + React Hook Form + Zod), quick API inventory tools, and customer order status updates.
- **REST API Route Handlers:** Full JSON API endpoints for products, orders, registration, and profile management.

---

## Requirements

- **Node.js** 20+
- **MongoDB** (local or MongoDB Atlas)

---

## Getting Started

```bash
npm install
cp .env.example .env.local
```

Update `.env.local` with your MongoDB URI and `AUTH_SECRET`, then initialize the admin account in MongoDB:

```bash
npm run seed
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Environment

| Variable | Purpose |
| :--- | :--- |
| `STORE_NAME` | Server-side store name. |
| `NEXT_PUBLIC_STORE_NAME` | Client-exposed storefront brand name. |
| `MONGODB_URI` | MongoDB connection string (local or Atlas). |
| `DATABASE_URL` | Fallback MongoDB connection string. |
| `AUTH_SECRET` | Random Auth.js JWT encryption secret. |
| `AUTH_TRUST_HOST` | Allows Auth.js to trust the deployment host (`true`). |
| `AUTH_URL` | Canonical application URL (`http://localhost:3000` or production domain). |

---

## Scripts

```bash
npm run dev     # start development server
npm run build   # production build
npm run start   # start production server
npm run lint    # ESLint
npm run seed    # initialize admin account in MongoDB
```

---

## Route Map

### Storefront
- `/` — Home page with hero, category showcase, and featured products
- `/products`, `/products/[id]` — Catalog listing and product detail page
- `/categories`, `/categories/electronics`, `/categories/electronics/mobile` — Category browsing
- `/shop/[...slug]`, `/store/[[...slug]]` — Catch-all and optional catch-all category routes
- `/cart`, `/checkout` — Shopping cart and checkout
- `/about`, `/contact`, `/terms` — Store information and support pages

### Auth & Account
- `/login` — Customer/Administrator sign-in and `@gmail.com` sign-up
- `/dashboard` — Protected customer profile and order history
- `/account` — Dynamic account overview

### Admin Dashboard
- `/admin` — Product management and recent customer orders
- `/admin/orders` — All customer orders and status management
- `/admin/products/new` — Add product form
- `/admin/products/[id]/edit` — Edit product form

---

## API

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `GET, POST` | `/api/auth/[...nextauth]` | Auth.js session and sign-in/out endpoints. |
| `POST` | `/api/auth/register` | Create a new `@gmail.com` customer account. |
| `GET, POST` | `/api/products` | List products (with optional `category`) or create product (Admin). |
| `GET, PUT, PATCH, DELETE` | `/api/products/[id]` | Get, replace, update, or delete a product (Admin for mutations). |
| `GET, POST` | `/api/orders` | List user/admin orders or place a new order. |
| `GET` | `/api/orders/[id]` | Get order detail (owner or Admin only). |
| `PATCH` | `/api/profile` | Update authenticated user's display name. |

---

## Architecture

- `src/app` — App Router pages, route groups, layouts, loading/error/not-found states, Server Actions, and Route Handlers.
- `src/components` — Layout, storefront, product, cart, auth, and admin UI components.
- `src/lib/services` — Product catalog (`product.service.ts`) and order (`order.service.ts`) logic.
- `src/lib/db/models` — Mongoose schemas (`User.ts`, `Order.ts`).
- `src/lib/auth` — Password hashing (`password.ts`) and server-side admin role checks (`admin-guard.ts`).
- `src/lib/validations` — Shared Zod schemas (`product.schema.ts`) used by forms, Server Actions, and API routes.
- `src/hooks` — Persistent shopping cart hook (`useCart.ts`).
- `src/data/product.json` — Curated 19-product Indian catalog.
- `scripts/seed.mjs` — Admin user initialization script.

---

## Business Rules

- All product prices, subtotals, shipping fees, and order totals are formatted in **Indian Rupees (`₹`)**.
- Orders under `₹999` carry a `₹79` shipping fee; orders `₹999` and above ship free.
- Customer registration requires a valid `@gmail.com` email address and always assigns the `USER` role.
- Order totals are computed on the server from catalog prices, never trusted from client totals.
- Admin routes, Server Actions, and mutation APIs enforce `ADMIN` role verification on the server.
- Order detail queries enforce ownership (`order.userId === session.user.id`) for customers and allow full access for `ADMIN`.

---

## Verification

```bash
npm run lint
npm run build
```
