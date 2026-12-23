import { Metadata } from 'next'
import { getAllRecipes } from '@/lib/recipes'
import RecipesClient from './RecipesClient'

export const metadata: Metadata = {
  title: 'All Recipes | Caribbean Spice & Spirit',
  description: 'Browse our complete collection of authentic Caribbean recipes. Filter by cuisine, category, or dietary preference.',
}

const cuisines = [
  { name: 'All', slug: 'all', count: 0 },
  { name: 'Jamaican', slug: 'jamaican', count: 24 },
  { name: 'Trinidadian', slug: 'trinidadian', count: 18 },
  { name: 'Barbadian', slug: 'barbadian', count: 12 },
  { name: 'Haitian', slug: 'haitian', count: 8 },
  { name: 'Cuban', slug: 'cuban', count: 10 },
  { name: 'Puerto Rican', slug: 'puerto-rican', count: 14 },
]

const categories = [
  { name: 'All', slug: 'all' },
  { name: 'Breakfast', slug: 'breakfast' },
  { name: 'Lunch', slug: 'lunch' },
  { name: 'Dinner', slug: 'dinner' },
  { name: 'Dessert', slug: 'dessert' },
  { name: 'Side Dish', slug: 'side-dish' },
  { name: 'Drinks', slug: 'drinks' },
  { name: 'Sauces & Condiments', slug: 'sauces' },
]

const diets = [
  { name: 'All', slug: 'all' },
  { name: 'Vegetarian', slug: 'vegetarian' },
  { name: 'Vegan', slug: 'vegan' },
  { name: 'Gluten-Free', slug: 'gluten-free' },
  { name: 'Dairy-Free', slug: 'dairy-free' },
]

export default function RecipesPage() {
  const recipes = getAllRecipes()
  cuisines[0].count = recipes.length

  return (
    <main id="main-content" className="min-h-screen">
      {/* Hero */}
      <header className="relative py-20 md:py-32 bg-gray-900" aria-labelledby="recipes-hero-title">
        <div className="absolute inset-0">
          <img
            src="/images/recipes/recipes-hero.svg"
            alt=""
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        <div className="relative container">
          <h1 id="recipes-hero-title" className="font-display text-4xl md:text-5xl lg:text-6xl font-medium text-white mb-4">
            All Recipes
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl">
            Discover authentic Caribbean recipes from across the islands. Filter by cuisine, meal type, or dietary needs.
          </p>
        </div>
      </header>

      <RecipesClient recipes={recipes} cuisines={cuisines} categories={categories} diets={diets} />

      {/* Footer CTA */}
      <section className="py-16 bg-teal-600 text-white" aria-labelledby="cta-title">
        <div className="container text-center">
          <h2 id="cta-title" className="font-display text-3xl md:text-4xl mb-4">Want More Recipes?</h2>
          <p className="text-lg text-teal-100 mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter for weekly Caribbean recipes, cooking tips, and food stories delivered to your inbox.
          </p>
          <form action="/api/newsletter" method="POST" className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              name="email"
              placeholder="your@email.com"
              required
              className="flex-1 px-4 py-3 text-base bg-white text-gray-900 rounded-lg focus-visible"
            />
            <button type="submit" className="btn btn-primary whitespace-nowrap bg-white text-teal-600 hover:bg-teal-50">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </main>
  )
}