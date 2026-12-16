[README.md](https://github.com/user-attachments/files/36456535/README.md)
# AgriLoop

> **"Put your money where the soil is."**

AgriLoop is a minimalist bilingual (English & Telugu) e-commerce web application for farm-direct organic produce, forest honey, traditional millets, unpolished pulses, wood-pressed oils, and natural herbs—priced in Indian Rupees (`₹`) and backed by Supabase for authentication and persistent data storage.

---

## Features

- **Bilingual Product Catalog (English & Telugu):** 23 organic farm and forest products—including raw honeys, tribal millets, country pulses, cold-pressed oils, turmeric, palm/forest jaggery, soapnuts, shikakai, moringa, and henna—displayed with both English and Telugu names and `₹/kg` or `₹/Lit` pricing.
- **Smart Sticky Search with Autocomplete:** Search bar in the hero section that displays instant product suggestions as you type (matching English or Telugu names) and smoothly docks into the sticky top header when scrolling down.
- **Interactive Shopping Cart:** Slide-over cart drawer with live quantity updates, item removal, subtotal calculation, and automatic cloud syncing for signed-in users.
- **Checkout & Payment Flow:** Dedicated checkout page to capture delivery address details, phone number, and payment mode (**UPI** or **Cash on Delivery**), followed by an order confirmation summary.
- **Supabase Authentication:** Sign In and Sign Up flows powered by Supabase Auth (`supabase.auth.signInWithPassword` and `supabase.auth.signUp`).
- **Order History & Management:** Authenticated users can view placed orders, shipping/payment summaries, and cancel orders via the **My Orders** modal.
- **Contact Modal:** Inquiry submission form persisted directly to Supabase.

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite
- **Styling:** Tailwind CSS v4, Lucide React icons
- **Backend & Auth:** Supabase (`@supabase/supabase-js`) with PostgreSQL and Row Level Security (RLS)

---

## Project Structure

```text
├── index.html                  # HTML entry point
├── package.json                # Dependencies and npm scripts
├── supabase_schema.sql         # SQL schema, RLS policies, and 23-product seed script
├── vite.config.ts              # Vite configuration
└── src/
    ├── App.tsx                 # Main application state, routing, and Supabase sync
    ├── supabaseClient.js       # Supabase URL, publishable key, and client setup
    ├── types.ts                # TypeScript interfaces (Product, CartItem, PlacedOrder, etc.)
    ├── data/
    │   └── products.ts         # Local fallback catalog of all 23 products
    ├── services/
    │   └── supabaseService.ts  # CRUD helpers for products, cart_items, orders, contact_messages
    └── components/
        ├── AuthPage.tsx        # Sign In / Sign Up page
        ├── SignIn.tsx          # Sign In wrapper
        ├── SignUp.tsx          # Sign Up wrapper
        ├── Header.tsx          # Sticky navigation bar with docked search, Orders, Auth, and Cart
        ├── Hero.tsx            # Hero banner with top search bar and Explore Products CTA
        ├── SearchBar.tsx       # Autocomplete search bar with live product suggestions
        ├── CoreValues.tsx      # 3-column value propositions
        ├── ProductGrid.tsx     # Responsive product grid with category/search filtering
        ├── CartDrawer.tsx      # Slide-over shopping cart
        ├── CheckoutPage.tsx    # Delivery address, phone number, and UPI / COD payment form
        ├── OrderConfirmation.tsx # Order receipt view
        ├── OrdersModal.tsx     # Authenticated user order history & cancellation
        ├── ContactModal.tsx    # Contact inquiry form
        ├── Toast.tsx           # Add-to-cart notification toast
        └── Footer.tsx          # Minimal footer
```

---

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Supabase

1. Update `SUPABASE_URL` and `SUPABASE_PUBLIC_KEY` in `src/supabaseClient.js` if you want to point to a different Supabase project:
   ```js
   const SUPABASE_URL = "https://your-project-id.supabase.co";
   const SUPABASE_PUBLIC_KEY = "your-publishable-or-anon-key";
   ```
2. Open your **Supabase Dashboard → SQL Editor → New query**, paste the contents of `supabase_schema.sql`, and run it. This creates:
   - `public.products` (seeded with all 23 products)
   - `public.cart_items` (protected by `auth.uid() = user_id` RLS policies)
   - `public.orders` (protected by `auth.uid() = user_id` RLS policies, with guest checkout support)
   - `public.contact_messages` (for contact inquiries)

### 3. Run the Development Server

```bash
npm run dev
```

The app runs on `http://localhost:3000`.

### 4. Type-Check & Build for Production

```bash
npm run lint
npm run build
```

You can preview the production build locally with:

```bash
npm run preview
```
