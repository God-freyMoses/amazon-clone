# Amazon Clone (React + Vite + Tailwind)

A simple Amazon-style storefront UI built with React, TypeScript, Vite, and Tailwind CSS.

## Features

- Product listing with search, category filter, price filter, and sorting
- Product details modal with quantity and recommendations
- Cart drawer with quantity controls
- Checkout flow (multi-step) with basic form validation
- Wishlist page
- Toast notifications
- Dark mode toggle
- LocalStorage persistence for cart, wishlist, and theme


## Tech Stack

- React + TypeScript
- Vite
- Tailwind CSS v4
- lucide-react (icons)

## Getting Started

Install dependencies:

```bash
npm install
```

Run the dev server:

```bash
npm run dev
```




## Project Structure

```text
src/
  components/    UI components (Navbar, ProductGrid, CartPanel, Checkout, etc.)
  context/       Store + Theme contexts
  data/          Static product data
  utils/         Small utilities (e.g. className helper)
  App.tsx        Page composition and navigation state
  main.tsx       React entry point
```

## Notes

- This project uses static product data in `src/data/products.ts`.
- Cart and wishlist data are saved in the browser via LocalStorage.

