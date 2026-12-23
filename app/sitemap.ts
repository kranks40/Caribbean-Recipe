import { MetadataRoute } from 'next'
import { getAllRecipes } from '@/lib/recipes'

const siteUrl = 'https://caribbeanspiceandspirit.com'

export default function sitemap(): MetadataRoute.Sitemap {
  const recipes = getAllRecipes()
  const recipeUrls = recipes.map((recipe) => ({
    url: `${siteUrl}/recipes/${recipe.slug}`,
    lastModified: recipe.updatedDate ? new Date(recipe.updatedDate) : new Date(recipe.publishedDate),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  const blogPosts = [
    'history-of-jerk',
    'scotch-bonnet-guide',
    'rum-cake-tradition',
    'roti-vs-paratha',
    'callaloo-varieties',
    'pimento-wood-alternatives',
  ]

  const blogUrls = blogPosts.map((slug) => ({
    url: `${siteUrl}/blog/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${siteUrl}/recipes`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${siteUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${siteUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${siteUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    ...recipeUrls,
    ...blogUrls,
  ]
}