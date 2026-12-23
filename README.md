# Caribbean Spice & Spirit

Authentic Caribbean recipes, cooking techniques, and food stories — built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- **Recipe Pages** — Full schema.org Recipe markup, printable versions, ingredient scaling, step-by-step instructions with tips
- **Blog** — Long-form food writing with categories, tags, and related posts
- **Responsive Design** — Mobile-first, accessible, dark mode support
- **SEO Optimized** — Sitemap, robots.txt, Open Graph, Twitter Cards, JSON-LD structured data
- **Performance** — Static generation, optimized images, font optimization

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Fonts**: Playfair Display (display), DM Sans (UI)
- **Deployment**: Vercel (recommended)

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
caribbean-spice-spirit/
├── app/
│   ├── api/              # API routes (newsletter, contact)
│   ├── blog/             # Blog pages
│   │   ├── [slug]/       # Individual blog posts
│   │   └── page.tsx      # Blog index
│   ├── recipes/          # Recipe pages
│   │   ├── [slug]/       # Individual recipes
│   │   └── page.tsx      # Recipe index with filters
│   ├── about/            # About page
│   ├── contact/          # Contact page
│   ├── globals.css       # Global styles + Tailwind
│   ├── layout.tsx        # Root layout
│   ├── page.tsx          # Homepage
│   └── sitemap.ts        # Dynamic sitemap
├── lib/
│   └── recipes.ts        # Recipe data & types
├── public/               # Static assets
├── tailwind.config.ts    # Tailwind configuration
└── tsconfig.json         # TypeScript configuration
```

## Adding Recipes

Edit `lib/recipes.ts` to add new recipes. Each recipe needs:

- Basic info (slug, title, description, cuisine, tags)
- Time, servings, difficulty
- Ingredient groups with items (amount, unit, name, notes)
- Steps (number, title, description, optional time/tips)
- Optional notes, nutrition info
- Images in `/public/images/recipes/`

## Adding Blog Posts

Edit `app/blog/[slug]/page.tsx` to add new posts. Each post needs:

- Slug, title, excerpt, full content (HTML)
- Image, author, date, read time
- Tags, category

## Design System

Colors are Caribbean-inspired:
- **Ocean Teal** (#1D9E75) — Primary brand
- **Coral Reef** (#D85A30) — CTAs, accents
- **Rum Amber** (#BA7517) — Warm highlights
- **Plantain Green** (#639922) — Fresh/herb tags
- **Charcoal** (#3D3D3D) — Body text
- **Sand** (#EFEFEF) — Surface backgrounds

Typography:
- Display: Playfair Display (serif, elegant)
- UI: DM Sans (clean, readable)
- Scale: Clamp-based fluid typography

## Accessibility

- Semantic HTML5
- ARIA labels on interactive elements
- Focus-visible styles
- Skip links
- Color contrast (WCAG AA)
- Reduced motion support
- Print stylesheets

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import in Vercel
3. Add environment variables if needed
4. Deploy

### Environment Variables

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.com
# Optional: for email integrations
CONVERTKIT_API_KEY=
RESEND_API_KEY=
```

## License

MIT License — feel free to use this as a starting point for your own food blog.

## Credits

- Recipe photography: [Your sources]
- Fonts: Google Fonts (Playfair Display, DM Sans)
- Icons: Inline SVG (Tabler-style)
- Inspiration: Caribbean home cooks everywhere