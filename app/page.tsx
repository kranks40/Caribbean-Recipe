import Link from 'next/link'
import RecipeCarousel from '@/components/RecipeCarousel'
import { getAllRecipes } from '@/lib/recipes'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Caribbean Spice & Spirit | Authentic Caribbean Recipes & Stories',
  description: 'Discover authentic Caribbean recipes, cooking techniques, and food stories. From jerk chicken to callaloo, rum cake to roti — real flavors from the islands.',
}

const categories = [
  { name: 'Grenadian', count: 5, color: 'green' },
  { name: 'Jamaican', count: 24, color: 'teal' },
  { name: 'Trinidadian', count: 18, color: 'coral' },
  { name: 'Barbadian', count: 12, color: 'amber' },
  { name: 'Haitian', count: 8, color: 'green' },
  { name: 'Cuban', count: 10, color: 'teal' },
  { name: 'Puerto Rican', count: 14, color: 'coral' },
]

export default function HomePage() {
  return (
    <main id="main-content">
      {/* Hero Section */}
      <section className="home-hero" aria-labelledby="hero-title">
        <div className="home-hero-inner">
          <div className="home-hero-copy">
            <p className="home-hero-eyebrow">Caribbean kitchen notes</p>
            <h1 id="hero-title">Island cooking, shared at the table.</h1>
            <p className="home-hero-description">Discover the spices, stories and everyday dishes that bring Caribbean kitchens to life.</p>
            <Link href="/recipes" className="home-hero-button">Find your next dish</Link>
          </div>
          <div className="home-hero-media">
            <Link href="/recipes/jerk-chicken" className="home-hero-feature">
              <img src="/images/recipes/jerk-chicken-feature.webp" alt="Jerk chicken with rice and greens on a plate" fetchPriority="high" />
              <div className="home-hero-feature-caption">
                <span>Recipe spotlight</span>
                <h2>Jamaican Jerk Chicken <span aria-hidden="true">&rarr;</span></h2>
              </div>
            </Link>
            <p className="home-hero-credit">Photo by <a href="https://commons.wikimedia.org/wiki/File:MyPlate_gov_Cultural_Food_(20241025-USDA-FNS-UNK-0039).jpg">USDA Food and Nutrition Service</a></p>
          </div>
        </div>
      </section>

      {/* Featured Recipes */}
      <RecipeCarousel recipes={['jerk-chicken', 'ackee-saltfish', 'doubles', 'soup-joumou', 'mofongo', 'macaroni-pie', 'rice-and-peas', 'brown-stew-oxtail', 'curry-goat', 'callaloo', 'roti', 'rum-cake'].flatMap(slug => {
        const recipe = getAllRecipes().find(item => item.slug === slug)
        if (!recipe) return []
        const { title, description, image, time, servings, cuisine } = recipe
        return [{ slug, title, description, image, time, servings, cuisine }]
      })} />

      {/* Categories */}
      <section className="py-20 bg-white" aria-labelledby="categories-title">
        <div className="container">
          <h2 id="categories-title" className="font-display text-3xl md:text-4xl text-center mb-12">Browse by Cuisine</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-4xl mx-auto">
            {categories.map((cat) => (
              <Link
                key={cat.name}
                href={`/recipes?cuisine=${cat.name.toLowerCase()}`}
                className="card p-6 text-center group transition-colors"
              >
                <div className={`text-4xl mb-3 text-${cat.color}-600 dark:text-${cat.color}-400`}>
                  {cat.name === 'Grenadian' && '\uD83C\uDDEC\uD83C\uDDE9'}
                  {cat.name === 'Jamaican' && '🇯🇲'}
                  {cat.name === 'Trinidadian' && '🇹🇹'}
                  {cat.name === 'Barbadian' && '🇧🇧'}
                  {cat.name === 'Haitian' && '🇭🇹'}
                  {cat.name === 'Cuban' && '🇨🇺'}
                  {cat.name === 'Puerto Rican' && '🇵🇷'}
                </div>
                <h3 className="font-display text-xl font-medium">{cat.name}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{getAllRecipes().filter(recipe => recipe.cuisine === cat.name).length} recipes</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20" aria-labelledby="newsletter-title">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <h2 id="newsletter-title" className="font-display text-3xl md:text-4xl mb-4">Get Island Flavors in Your Inbox</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              Weekly recipes, cooking tips, and stories from the Caribbean kitchen. No spam, just flavor.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto" action="/api/newsletter" method="POST">
              <label htmlFor="email" className="sr-only">Email address</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="your@email.com"
                required
                className="flex-1 px-4 py-3 text-base border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 focus-visible"
              />
              <button type="submit" className="btn btn-primary whitespace-nowrap">
                Subscribe
              </button>
            </form>
            <p className="text-xs text-gray-500 dark:text-gray-500 mt-4">Unsubscribe anytime. We respect your privacy.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-16" role="contentinfo">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="md:col-span-2">
              <h3 className="font-display text-2xl text-white mb-4">Caribbean Spice & Spirit</h3>
              <p className="text-gray-400 max-w-xs">
                Preserving and sharing authentic Caribbean recipes and food culture.
                Every recipe tested in our kitchen, cooked with love.
              </p>
            </div>
            <nav>
              <h4 className="font-medium text-white mb-4">Recipes</h4>
              <ul className="space-y-2">
                <li><Link href="/recipes?cuisine=jamaican" className="hover:text-white transition-colors">Jamaican</Link></li>
                <li><Link href="/recipes?cuisine=trinidadian" className="hover:text-white transition-colors">Trinidadian</Link></li>
                <li><Link href="/recipes?cuisine=barbadian" className="hover:text-white transition-colors">Barbadian</Link></li>
                <li><Link href="/recipes?category=dessert" className="hover:text-white transition-colors">Desserts</Link></li>
              </ul>
            </nav>
            <nav>
              <h4 className="font-medium text-white mb-4">More</h4>
              <ul className="space-y-2">
                <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
                <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link></li>
                <li><Link href="/terms" className="hover:text-white transition-colors">Terms</Link></li>
              </ul>
            </nav>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm text-gray-500">
            <p>© {new Date().getFullYear()} Caribbean Spice & Spirit. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}