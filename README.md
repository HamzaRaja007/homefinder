# HomeFinder

A modern, responsive real estate discovery and property listing web application built with **React**, **Vite**, **Tailwind CSS**, and **React Router** (`HashRouter` for seamless GitHub Pages deployment).

---

## Overview

HomeFinder lets buyers and investors browse curated houses, apartments, and buildable plots across major U.S. markets. Every search and filter is synchronized with the URL query string so filtered results can be bookmarked or shared directly.

---

## Features

- **5 Core Pages**:
  - **Home**: Full-bleed architectural hero with instant search bar, featured properties, and city exploration cards.
  - **Listings**: Full catalog of 22 dummy properties with live filtering, sorting, view toggling, and pagination.
  - **Property Detail**: Multi-image gallery, property specs & highlights, embedded OpenStreetMap location, interactive mortgage calculator, agent card, and enquiry form.
  - **Saved Properties**: Bookmark favorites with a heart toggle persisted in `localStorage`.
  - **Contact Agent**: Interactive advisor directory and direct enquiry form.
- **Shareable URL Filters**: City, max price slider, minimum bedrooms, property type (`house`, `apartment`, `plot`), keyword search, sort order (`newest`, `price-asc`, `price-desc`), view mode (`grid`/`list`), and page number are reflected in the URL query string.
- **Polished UX States**: Skeleton loaders during filter transitions and clean empty states when no listings match or no favorites are saved.
- **GitHub Pages Ready**: Configured with `HashRouter` and `base: './'` in `vite.config.js`.

---

## Tech Stack

- **Framework**: React 19 + Vite 6
- **Routing**: React Router DOM 7 (`HashRouter`)
- **Styling**: Tailwind CSS 4 (`@tailwindcss/vite`)
- **Icons**: Lucide React
- **Typography**: Cinzel (display) & Josefin Sans (body) via Google Fonts

---

## Screenshots

> Add screenshots of your deployed build here:
>
> - **Home Hero & Featured Properties**: `docs/screenshots/home.png`
> - **Listings & URL-Synced Filters**: `docs/screenshots/listings.png`
> - **Property Detail & Mortgage Calculator**: `docs/screenshots/detail.png`

---

## Setup Steps

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```

3. **Build for production**:
   ```bash
   npm run build
   ```

4. **Preview the production build locally**:
   ```bash
   npm run preview
   ```

5. **Deploy to GitHub Pages**:
   - Run `npm run build` to generate the `dist/` folder.
   - Publish `dist/` to your `gh-pages` branch (or configure GitHub Actions to deploy `dist/`). Because `App.jsx` uses `HashRouter` and `vite.config.js` sets `base: './'`, all routes work out of the box without server-side rewrite rules.

---

## Project Structure

```text
src/
├── components/
│   ├── EmptyState.jsx
│   ├── EnquiryForm.jsx
│   ├── FilterBar.jsx
│   ├── Footer.jsx
│   ├── ImageGallery.jsx
│   ├── MortgageCalculator.jsx
│   ├── Navbar.jsx
│   ├── Pagination.jsx
│   ├── PropertyCard.jsx
│   ├── PropertyMap.jsx
│   └── PropertySkeleton.jsx
├── data/
│   └── properties.js
├── hooks/
│   ├── useFavorites.js
│   └── usePropertyFilters.js
├── pages/
│   ├── ContactPage.jsx
│   ├── HomePage.jsx
│   ├── ListingsPage.jsx
│   ├── PropertyDetailPage.jsx
│   └── SavedPage.jsx
├── utils/
│   └── formatters.js
├── App.jsx
├── index.css
└── main.jsx
```
