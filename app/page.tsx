import Link from 'next/link'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Caribbean Spice & Spirit | Authentic Caribbean Recipes & Stories',
  description: 'Discover authentic Caribbean recipes, cooking techniques, and food stories. From jerk chicken to callaloo, rum cake to roti — real flavors from the islands.',
}

const featuredRecipes = [
  {
    slug: 'jerk-chicken',
    title: 'Jerk Chicken',
    description: 'The iconic Jamaican dish — smoky, spicy, and deeply flavorful. Marinated overnight in allspice, scotch bonnet, and thyme, then grilled over pimento wood.',
    image: '/images/recipes/jerk-chicken.svg',
    time: '2 hrs 30 min',
    servings: '6',
    tags: ['Jamaican', 'Grill', 'Spicy', 'Dinner'],
    cuisine: 'Jamaican',
  },
  {
    slug: 'callaloo',
    title: 'Callaloo',
    description: 'Velvety Caribbean spinach stew with okra, coconut milk, and crab. A Trinidadian staple that\'s both comforting and deeply nutritious.',
    image: '/images/recipes/callaloo.svg',
    time: '45 min',
    servings: '4',
    tags: ['Trinidadian', 'Vegetarian Option', 'Stew', 'Lunch'],
    cuisine: 'Trinidadian',
  },
  {
    slug: 'rum-cake',
    title: 'Black Rum Cake',
    description: 'Dense, boozy, and studded with dried fruits soaked for months in dark rum. The centerpiece of every Caribbean Christmas.',
    image: '/images/recipes/rum-cake.svg',
    time: '2 hrs',
    servings: '12',
    tags: ['Holiday', 'Dessert', 'Rum', 'Make Ahead'],
    cuisine: 'Pan-Caribbean',
  },
  {
    slug: 'roti',
    title: 'Trinidadian Roti',
    description: 'Flaky, buttery flatbread wrapped around curried chickpeas, potatoes, and pumpkin. Street food elevated to an art form.',
    image: '/images/recipes/roti.svg',
    time: '1 hr 30 min',
    servings: '8',
    tags: ['Trinidadian', 'Street Food', 'Curry', 'Vegetarian'],
    cuisine: 'Trinidadian',
  },
  {
    slug: 'rice-and-peas',
    title: 'Rice and Peas',
    description: 'Coconut-kissed rice with kidney beans, scallion, thyme, and scotch bonnet. The Sunday lunch essential across the islands.',
    image: '/images/recipes/rice-peas.svg',
    time: '40 min',
    servings: '6',
    tags: ['Jamaican', 'Side Dish', 'Coconut', 'Gluten-Free'],
    cuisine: 'Jamaican',
  },
  {
    slug: 'doubles',
    title: 'Doubles',
    description: 'Two fluffy bara (fried flatbreads) sandwiching curried channa, topped with tamarind, kuchela, and pepper sauce. Trinidad\'s favorite breakfast.',
    image: '/images/recipes/doubles.svg',
    time: '1 hr',
    servings: '12',
    tags: ['Trinidadian', 'Breakfast', 'Street Food', 'Vegan'],
    cuisine: 'Trinidadian',
  },
]

const categories = [
  { name: 'Jamaican', count: 24, color: 'teal' },
  { name: 'Trinidadian', count: 18, color: 'coral' },
  { name: 'Barbadian', count: 12, color: 'amber' },
  { name: 'Haitian', count: 8, color: 'green' },
  { name: 'Cuban', count: 10, color: 'teal' },
  { name: 'Puerto Rican', count: 14, color: 'coral' },
]

function RecipeCard({ recipe }: { recipe: typeof featuredRecipes[0] }) {
  return (
    <article className="card group">
      <Link href={`/recipes/${recipe.slug}`} className="block focus-visible">
        <div className="relative aspect-square overflow-hidden">
          <img
            src={recipe.image}
            alt={recipe.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 hero-overlay"></div>
          <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
            <h3 className="font-display text-xl mb-1">{recipe.title}</h3>
            <p className="text-sm opacity-90 line-clamp-2">{recipe.description}</p>
          </div>
        </div>
        <div className="p-4">
          <div className="flex flex-wrap gap-1.5 mb-3">
            {recipe.tags.slice(0, 3).map((tag) => (
              <span key={tag} className={`tag tag-${recipe.cuisine.toLowerCase().includes('trinidadian') ? 'coral' : recipe.cuisine.toLowerCase().includes('jamaican') ? 'teal' : 'amber'}`}>
                {tag}
              </span>
            ))}
          </div>
          <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
            <span className="flex items-center gap-1">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              {recipe.time}
            </span>
            <span className="flex items-center gap-1">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
              {recipe.servings} servings
            </span>
          </div>
        </div>
      </Link>
    </article>
  )
}

export default function HomePage() {
  return (
    <main id="main-content">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-end" aria-labelledby="hero-title">
        <div className="absolute inset-0 z-0">
          <img
            src="/hero-caribbean.svg"
            alt="Assortment of Caribbean dishes: jerk chicken, rice and peas, fried plantains, and callaloo"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 hero-overlay" />
        </div>
        <div className="relative z-10 container py-20">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-medium text-white bg-coral-reef rounded-full">
              Authentic Recipes from the Islands
            </span>
            <h1 id="hero-title" className="font-display text-4xl md:text-5xl lg:text-6xl font-medium text-white mb-6 leading-tight">
              Caribbean Spice & Spirit
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl leading-relaxed">
              Real flavors, real stories. From Jamaican jerk to Trinidadian doubles,
              Haitian griot to Barbadian cou-cou — cooked the way grandma taught us.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/recipes" className="btn btn-primary text-lg px-8 py-3">
                Explore Recipes
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </Link>
              <Link href="/about" className="btn btn-secondary text-lg px-8 py-3 bg-transparent border-white text-white hover:bg-white hover:text-black">
                Our Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Recipes */}
      <section className="py-20" aria-labelledby="featured-title">
        <div className="container">
          <div className="flex items-center justify-between mb-12">
            <h2 id="featured-title" className="font-display text-3xl md:text-4xl">Featured Recipes</h2>
            <Link href="/recipes" className="btn btn-ghost">
              View All
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </Link>
          </div>
          <div className="recipe-grid" role="list">
            {featuredRecipes.map((recipe) => (
              <RecipeCard key={recipe.slug} recipe={recipe} />
            ))}
          </div>
        </div>
      </section>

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
                  {cat.name === 'Jamaican' && '🇯🇲'}
                  {cat.name === 'Trinidadian' && '🇹🇹'}
                  {cat.name === 'Barbadian' && '🇧🇧'}
                  {cat.name === 'Haitian' && '🇭🇹'}
                  {cat.name === 'Cuban' && '🇨🇺'}
                  {cat.name === 'Puerto Rican' && '🇵🇷'}
                </div>
                <h3 className="font-display text-xl font-medium">{cat.name}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{cat.count} recipes</p>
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