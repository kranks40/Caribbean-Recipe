import { Metadata } from 'next'
import Link from 'next/link'
import { format } from 'date-fns'

export const metadata: Metadata = {
  title: 'Blog | Caribbean Spice & Spirit',
  description: 'Stories, techniques, and culture from the Caribbean kitchen. Learn about ingredients, traditions, and the people behind the food.',
}

const posts = [
  {
    slug: 'history-of-jerk',
    title: 'The History of Jerk: From Maroon Communities to Global Phenomenon',
    excerpt: 'How a preservation technique born of necessity became Jamaica\'s most famous culinary export. A story of resistance, ingenuity, and flavor.',
    image: '/images/blog/jerk-history.svg',
    author: 'Caribbean Spice & Spirit',
    date: '2024-11-15',
    readTime: '8 min read',
    tags: ['History', 'Jamaican', 'Culture'],
    category: 'Food History',
  },
  {
    slug: 'scotch-bonnet-guide',
    title: 'Scotch Bonnet Peppers: A Complete Guide to the Caribbean\'s Favorite Heat',
    excerpt: 'Everything you need to know about selecting, handling, and cooking with scotch bonnets. Plus: what to substitute when you can\'t find them.',
    image: '/images/blog/scotch-bonnet.svg',
    author: 'Caribbean Spice & Spirit',
    date: '2024-10-22',
    readTime: '6 min read',
    tags: ['Ingredients', 'Technique', 'Spicy'],
    category: 'Ingredient Guide',
  },
  {
    slug: 'rum-cake-tradition',
    title: 'Why Every Caribbean Family Has a Rum Cake Recipe (And Why They\'re All Different)',
    excerpt: 'The Christmas cake that\'s more than dessert — it\'s a family heirloom. We explore the variations across islands and generations.',
    image: '/images/blog/rum-cake-tradition.svg',
    author: 'Caribbean Spice & Spirit',
    date: '2024-10-01',
    readTime: '7 min read',
    tags: ['Holiday', 'Tradition', 'Dessert'],
    category: 'Culture',
  },
  {
    slug: 'roti-vs-paratha',
    title: 'Roti, Paratha, Buss-Up-Shut: Understanding Caribbean Flatbreads',
    excerpt: 'They look similar but taste completely different. A breakdown of the flatbreads you\'ll find across the Caribbean and how to tell them apart.',
    image: '/images/blog/roti-types.svg',
    author: 'Caribbean Spice & Spirit',
    date: '2024-09-18',
    readTime: '5 min read',
    tags: ['Technique', 'Trinidadian', 'Street Food'],
    category: 'Technique',
  },
  {
    slug: 'callaloo-varieties',
    title: 'Callaloo Confusion: Amaranth, Taro, Spinach — What\'s Actually in the Pot?',
    excerpt: 'The leafy green that causes the most debate in Caribbean cooking. We settle the score on what callaloo really is, island by island.',
    image: '/images/blog/callaloo-varieties.svg',
    author: 'Caribbean Spice & Spirit',
    date: '2024-08-30',
    readTime: '6 min read',
    tags: ['Ingredients', 'Trinidadian', 'Jamaican'],
    category: 'Ingredient Guide',
  },
  {
    slug: 'pimento-wood-alternatives',
    title: 'No Pimento Wood? No Problem: Smoking Jerk at Home',
    excerpt: 'Authentic jerk needs pimento wood, but most of us don\'t have a pimento tree in the backyard. Here are the best alternatives that actually work.',
    image: '/images/blog/pimento-alternatives.svg',
    author: 'Caribbean Spice & Spirit',
    date: '2024-08-12',
    readTime: '5 min read',
    tags: ['Technique', 'Jamaican', 'Grilling'],
    category: 'Technique',
  },
]

const categories = [
  { name: 'All', slug: 'all', count: posts.length },
  { name: 'Food History', slug: 'food-history', count: 1 },
  { name: 'Ingredient Guide', slug: 'ingredient-guide', count: 2 },
  { name: 'Culture', slug: 'culture', count: 1 },
  { name: 'Technique', slug: 'technique', count: 2 },
]

function BlogCard({ post }: { post: typeof posts[0] }) {
  return (
    <article className="card group flex flex-col">
      <Link href={`/blog/${post.slug}`} className="block focus-visible">
        <div className="relative aspect-video overflow-hidden">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
        </div>
        <div className="p-6 flex flex-col flex-1">
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="tag tag-teal">{post.category}</span>
            {post.tags.slice(0, 2).map((tag) => (
              <span key={tag} className="tag tag-amber">{tag}</span>
            ))}
          </div>
          <h2 className="font-display text-xl mb-2 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
            {post.title}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-4 flex-1 line-clamp-3">{post.excerpt}</p>
          <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-500 pt-4 border-t border-gray-100 dark:border-gray-800">
            <span>{post.author}</span>
            <span className="flex items-center gap-1">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              {post.readTime}
            </span>
          </div>
        </div>
      </Link>
    </article>
  )
}

export default function BlogPage() {
  return (
    <main id="main-content" className="min-h-screen">
      {/* Hero */}
      <header className="relative py-20 md:py-32 bg-gray-900" aria-labelledby="blog-hero-title">
        <div className="absolute inset-0">
          <img
            src="/images/blog/blog-hero.svg"
            alt=""
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        <div className="relative container">
          <h1 id="blog-hero-title" className="font-display text-4xl md:text-5xl lg:text-6xl font-medium text-white mb-4">
            Caribbean Spice & Spirit Blog
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl">
            Stories, techniques, and culture from the Caribbean kitchen. Learn about ingredients, traditions, and the people behind the food.
          </p>
        </div>
      </header>

      {/* Category Filter */}
      <section className="py-8 bg-white border-b border-gray-200 dark:border-gray-800 sticky top-0 z-50 no-print" aria-label="Blog categories">
        <div className="container">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            {categories.map((cat) => (
              <button
                key={cat.slug}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  cat.slug === 'all'
                    ? 'bg-teal-600 text-white'
                    : 'bg-sand text-charcoal hover:bg-teal-100 dark:hover:bg-teal-900'
                }`}
                aria-pressed={cat.slug === 'all'}
              >
                {cat.name} <span className="ml-1 opacity-60">({cat.count})</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Posts Grid */}
      <section className="py-12" aria-labelledby="posts-title">
        <div className="container">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" role="list">
            {posts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16 bg-teal-600 text-white" aria-labelledby="blog-cta-title">
        <div className="container text-center">
          <h2 id="blog-cta-title" className="font-display text-3xl md:text-4xl mb-4">Never Miss a Story</h2>
          <p className="text-lg text-teal-100 mb-8 max-w-2xl mx-auto">
            Get the latest recipes, techniques, and Caribbean food culture delivered weekly.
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