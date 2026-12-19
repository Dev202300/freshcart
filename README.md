# FreshCart — Grocery Delivery App

[Live demo](https://freshcart-coral-eta.vercel.app/)

A grocery e-commerce front-end built with **Vite**, **React**, **React Router**,
**Tailwind CSS v4**, and **GSAP**.

## Getting started

```bash
npm install
npm run dev
```

## Build for production

```bash
npm run build
npm run preview
```

## Pages

- `/login` — split-screen sign-in page
- `/` — homepage: hero, perks bar, categories, popular products, app promo, newsletter
- `/products` — full product grid with sidebar category + price filters and sorting
- `/product/:id` — product detail: gallery, quantity picker, rating breakdown,
  customer reviews, related products
- `/deals` — flash deals grid with an orange banner
- `/orders` — My Orders, filterable by status
- `/orders/:id` — order detail: delivery OTP, map placeholder, delivery
  timeline, delivery partner card, itemised summary

## Stack

- Vite + React + React Router
- Tailwind CSS v4 (via `@tailwindcss/vite`)
- GSAP + ScrollTrigger — entrance timelines, scroll reveals, staggered grids,
  animated OTP digits, delivery-timeline draw, add-to-cart pulse
- Poppins (display) + Inter (body) from Google Fonts

## Structure

- `src/components/` — Logo, TopBar, Navbar, ProductCard, SmartImg, Footer
- `src/pages/` — Login, Home, Products, ProductDetail, Deals, MyOrders, OrderDetail
- `src/data/products.js` — product catalog and category data
- `src/data/orders.js` — sample orders, reviews, and rating breakdown

## Image reliability

All product, hero, and avatar images go through `SmartImg`
(`src/components/SmartImg.jsx`), which catches load failures and swaps in a
generated placeholder automatically — so a slow or dead image URL never
leaves a broken-image icon on the page.

## Note on branding

This project is an original grocery-delivery concept ("FreshCart") inspired
by the layout and UX patterns of popular grocery apps — it does not use any
third-party trademarks, logos, or copyrighted brand assets.

## Cart

The app now has a working cart backed by `CartContext`
(`src/context/CartContext.jsx`). Clicking the `+` on a product card or "Add
to Cart" on a product detail page adds it to the cart, the navbar cart icon
shows a live count, and `/cart` lists everything added with quantity
controls and an order summary.

## More pages & fixes

- `/account` — My Account with Profile, Addresses, Payment Methods, and
  Preferences tabs
- Navbar search bar is wired up — pressing Enter (or the search icon) sends
  you to `/products?q=...`, filtered by product name or category
- "Shop Now" and "Browse Categories" hero buttons scroll to their sections
  (with `scroll-mt` so the sticky navbar doesn't cover the target)
- Perk icons (Free Delivery, 100% Organic, Same Day, Secure Pay) are now
  clean SVG icons instead of emoji, and the bar sits below the hero instead
  of overlapping it
- Footer social icons are proper Instagram / Facebook / X SVG marks
