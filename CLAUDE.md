# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- Install dependencies: `npm install`
- Run development server: `npm run dev`
- Build for production: `npm run build`
- Start production server: `npm start`
- Lint code: `npm run lint`

## Architecture & Structure

- **Framework**: Next.js 14 (App Router) with TypeScript and Tailwind CSS.
- **`app/`**: Next.js App Router pages and API routes:
  - `page.tsx`: Homepage with hero, featured recipes, cuisine categories, and newsletter signup.
  - `recipes/`: Recipe index with filtering (`page.tsx`) and dynamic recipe detail pages (`[slug]/page.tsx` + `RecipeClient.tsx`).
  - `blog/`: Blog index (`page.tsx`) and dynamic post detail pages (`[slug]/page.tsx`).
  - `about/` & `contact/`: Static informational pages.
  - `api/`: Backend API routes for newsletter subscription and contact form submissions.
- **`lib/`**: Data layer (`recipes.ts`) containing static recipe definitions, ingredient types, nutrition info, and helper functions (`getRecipe`, `getAllRecipes`, etc.).
- **`public/`**: Static assets, SVG placeholder images for recipes/blog posts/heroes, favicon, sitemap, and webmanifest.
