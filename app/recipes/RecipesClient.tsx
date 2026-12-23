'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { getAllRecipes } from '@/lib/recipes'

function RecipeCard({ recipe }: { recipe: ReturnType<typeof getAllRecipes>[0] }) {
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

export default function RecipesClient({ recipes, cuisines, categories, diets }: {
    recipes: ReturnType<typeof getAllRecipes>,
    cuisines: any[],
    categories: any[],
    diets: any[]
}) {
  return (
    <>
      {/* Filters */}
      <section className="py-8 bg-white border-b border-gray-200 dark:border-gray-800 sticky top-0 z-50 no-print" aria-label="Recipe filters">
        <div className="container">
          <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
            <div className="flex-1 flex flex-wrap gap-2" role="group" aria-label="Filter by cuisine">
              {cuisines.map((cuisine) => (
                <button
                  key={cuisine.slug}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    cuisine.slug === 'all'
                      ? 'bg-teal-600 text-white'
                      : 'bg-sand text-charcoal hover:bg-teal-100 dark:hover:bg-teal-900'
                  }`}
                  aria-pressed={cuisine.slug === 'all'}
                >
                  {cuisine.name} <span className="ml-1 opacity-60">({cuisine.count})</span>
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
              {categories.map((cat) => (
                <button
                  key={cat.slug}
                  className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
                    cat.slug === 'all'
                      ? 'bg-teal-600 text-white'
                      : 'bg-sand text-charcoal hover:bg-teal-100 dark:hover:bg-teal-900'
                  }`}
                  aria-pressed={cat.slug === 'all'}
                >
                  {cat.name}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by diet">
              {diets.map((diet) => (
                <button
                  key={diet.slug}
                  className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
                    diet.slug === 'all'
                      ? 'bg-teal-600 text-white'
                      : 'bg-sand text-charcoal hover:bg-teal-100 dark:hover:bg-teal-900'
                  }`}
                  aria-pressed={diet.slug === 'all'}
                >
                  {diet.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Recipe Grid */}
      <section className="py-12" aria-labelledby="recipes-grid-title">
        <div className="container">
          <div className="recipe-grid" role="list">
            {recipes.map((recipe) => (
              <RecipeCard key={recipe.slug} recipe={recipe} />
            ))}
          </div>

          {recipes.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray-600 dark:text-gray-400 text-lg">No recipes match your filters.</p>
              <button className="btn btn-primary mt-4" onClick={() => window.location.reload()}>
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  )
}