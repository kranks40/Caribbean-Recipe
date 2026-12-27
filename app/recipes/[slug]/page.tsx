import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getRecipe, getAllRecipes, Recipe } from '@/lib/recipes'
import { format } from 'date-fns'
import RecipeClient from './RecipeClient'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const recipe = getRecipe(slug)
  if (!recipe) return { title: 'Recipe Not Found' }
  return {
    title: `${recipe.title} | Caribbean Spice & Spirit`,
    description: recipe.description,
    openGraph: {
      title: recipe.title,
      description: recipe.description,
      images: recipe.heroImage ? [recipe.heroImage] : [],
      type: 'article',
      publishedTime: recipe.publishedDate,
      modifiedTime: recipe.updatedDate,
      authors: [recipe.author],
      tags: recipe.tags,
    },
    twitter: {
      card: 'summary_large_image',
      title: recipe.title,
      description: recipe.description,
      images: recipe.heroImage ? [recipe.heroImage] : [],
    },
  }
}

export async function generateStaticParams() {
  const recipes = getAllRecipes()
  return recipes.map((recipe) => ({ slug: recipe.slug }))
}

export default async function RecipePage({ params }: Props) {
  const { slug } = await params
  const recipe = getRecipe(slug)
  if (!recipe) notFound()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Recipe',
    name: recipe.title,
    description: recipe.description,
    image: recipe.heroImage || recipe.image || undefined,
    author: { '@type': 'Person', name: recipe.author },
    datePublished: recipe.publishedDate,
    dateModified: recipe.updatedDate || recipe.publishedDate,
    prepTime: recipe.time,
    recipeYield: recipe.servings,
    recipeCategory: recipe.cuisine,
    recipeCuisine: 'Caribbean',
    recipeIngredient: recipe.ingredients.flatMap((g) =>
      g.items.map((i) => `${i.amount} ${i.unit} ${i.name}`.trim())
    ),
    recipeInstructions: recipe.steps.map((s) => ({
      '@type': 'HowToStep',
      text: `${s.title}: ${s.description}`,
    })),
    nutrition: recipe.nutrition
      ? {
          '@type': 'NutritionInformation',
          calories: `${recipe.nutrition.calories} kcal`,
          proteinContent: `${recipe.nutrition.protein}g`,
          carbohydrateContent: `${recipe.nutrition.carbs}g`,
          fatContent: `${recipe.nutrition.fat}g`,
          fiberContent: `${recipe.nutrition.fiber}g`,
          sodiumContent: `${recipe.nutrition.sodium}mg`,
        }
      : undefined,
  }

  const relatedRecipes = getAllRecipes()
    .filter((r) => r.cuisine === recipe.cuisine && r.slug !== recipe.slug)
    .slice(0, 4)

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <header className="relative min-h-[50vh] flex items-end bg-[#173b32] recipe-detail-hero" aria-labelledby="recipe-title">
        <div className="absolute inset-0 z-0 recipe-hero-media">
          {(recipe.heroImage || recipe.image) && <img
            src={recipe.heroImage || recipe.image}
            alt={`${recipe.title} - finished dish`}
            className="w-full h-full object-cover"
          />}
          <div className="absolute inset-0 hero-overlay" />
        </div>
        <div className="relative z-10 container py-16 recipe-detail-heading">
          <nav className="mb-6 no-print" aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-sm text-white/80">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li className="text-white/50" aria-hidden="true">/</li>
              <li><Link href="/recipes" className="hover:text-white">Recipes</Link></li>
              <li className="text-white/50" aria-hidden="true">/</li>
              <li><Link href={`/recipes?cuisine=${recipe.cuisine.toLowerCase()}`} className="hover:text-white">{recipe.cuisine}</Link></li>
              <li className="text-white/50" aria-hidden="true">/</li>
              <li aria-current="page" className="text-white font-medium">{recipe.title}</li>
            </ol>
          </nav>
          <div className="max-w-3xl">
            <span className={`inline-block px-3 py-1 text-sm font-medium text-white rounded-full tag-${recipe.cuisine.toLowerCase().includes('trinidadian') ? 'coral' : recipe.cuisine.toLowerCase().includes('jamaican') ? 'teal' : 'amber'} mb-4`}>
              {recipe.cuisine}
            </span>
            <h1 id="recipe-title" className="font-display text-4xl md:text-5xl lg:text-6xl font-medium text-white mb-4 leading-tight">
              {recipe.title}
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-6 max-w-2xl leading-relaxed">
              {recipe.description}
            </p>
            <div className="flex flex-wrap items-center gap-6 text-white/90">
              <div className="flex items-center gap-2">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                <span>{recipe.time}</span>
              </div>
              <div className="flex items-center gap-2">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                <span>{recipe.servings} servings</span>
              </div>
              <div className="flex items-center gap-2">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                <span className="capitalize">{recipe.difficulty}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {recipe.slug === "sorrel-drink" && <p className="container py-3 text-sm no-print">Photo by <a href="https://commons.wikimedia.org/wiki/File:Homemade_sorrel_drink.jpg">Stu Spivack</a>, <a href="https://creativecommons.org/licenses/by-sa/2.0/">CC BY-SA 2.0</a>. Resized for this site.</p>}

      {recipe.sourceUrl && <p className="container py-3 text-sm no-print">Culinary background: <a className="underline" href={recipe.sourceUrl} target="_blank" rel="noopener noreferrer">Explore the regional food guide</a></p>}

      {/* Main Content */}
      <RecipeClient recipe={recipe} relatedRecipes={relatedRecipes} />
    </article>
  )
}