# 🍕 FooDash — Premium Food Delivery App

A full-featured Next.js food delivery app with:
- 🏠 **Home Page** — Browse 12+ dishes, category filters, search & sort
- 🍔 **Food Detail** — Full dish info, ingredients, quantity selector, add to cart
- 🛒 **Cart Drawer** — Slide-out cart with quantity controls
- 💳 **Checkout Page** — Address form, payment selection, tip selection
- 🛵 **Order Tracking** — Live animated progress tracker with driver info

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Open browser
open http://localhost:3000
```

## 📁 Project Structure

```
foodash/
├── app/
│   ├── page.tsx          # Home — food listing
│   ├── food/[id]/        # Food detail page
│   ├── order/            # Checkout page
│   ├── tracking/         # Order tracking page
│   ├── layout.tsx        # Root layout with Navbar
│   └── globals.css       # Global styles
├── components/
│   ├── Navbar.tsx        # Sticky nav with cart button
│   ├── CartDrawer.tsx    # Slide-out cart
│   └── FoodCard.tsx      # Food grid card
└── lib/
    ├── data.ts           # Food data & types
    └── cart-context.tsx  # Cart state (React Context)
```

## 🎨 Design Highlights

- **Warm orange** brand palette with editorial typography
- **Playfair Display** for headings, **DM Sans** for body
- Smooth animations with CSS keyframes & staggered reveals
- Fully responsive — mobile first
- Sticky cart with live item count badge

## 🛠 Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Lucide React** (icons)
- **React Context** (cart state)
