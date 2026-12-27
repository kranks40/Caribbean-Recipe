'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Recipe } from '@/lib/recipes'
import { format } from 'date-fns'

interface RecipeClientProps {
  recipe: Recipe
  relatedRecipes: Recipe[]
}

function IngredientList({ recipe, servings }: { recipe: Recipe; servings: number }) {
  const baseServings = parseInt(recipe.servings) || 4
  const factor = servings / baseServings

  return (
    <div className="card p-6">
      <h2 className="font-display text-2xl mb-4">Ingredients</h2>
      {recipe.ingredients.map((group, groupIndex) => (
        <div key={groupIndex} className="mb-6 last:mb-0">
          <h3 className="font-medium text-lg mb-3 text-charcoal border-b border-gray-200 dark:border-gray-700 pb-2">
            {group.title}
          </h3>
          <ul className="ingredient-list space-y-2" role="list">
            {group.items.map((item, itemIndex) => {
              const parts = item.amount.split('/').map(Number)
              const amount = parts.length === 2 ? parts[0] / parts[1] : parts[0]
              const scaledAmount = item.amount && Number.isFinite(amount)
                ? (factor === 1 ? item.amount : String(Number((amount * factor).toFixed(2))))
                : ''
              const displayAmount = scaledAmount && scaledAmount !== 'NaN' ? scaledAmount : item.amount
              const id = `ing-${groupIndex}-${itemIndex}`
              return (
                <li key={itemIndex} className="flex items-baseline gap-3">
                  <input
                    type="checkbox"
                    id={id}
                    className="ingredient-checkbox"
                    aria-label={`Mark ${item.name} as prepared`}
                  />
                  <label htmlFor={id} className="flex-1 cursor-pointer">
                    <span className="font-mono text-charcoal">{displayAmount}</span>
                    {' '}
                    <span className="text-gray-600 dark:text-gray-400">{item.unit}</span>
                    {' '}
                    <span className="text-charcoal">{item.name}</span>
                    {item.notes && (
                      <span className="text-sm text-gray-500 dark:text-gray-500 ml-2">({item.notes})</span>
                    )}
                    {item.optional && (
                      <span className="text-sm text-gray-500 dark:text-gray-500 ml-2">(optional)</span>
                    )}
                  </label>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </div>
  )
}

function Steps({ steps }: { steps: Recipe['steps'] }) {
  return (
    <div className="card p-6">
      <h2 className="font-display text-2xl mb-6">Instructions</h2>
      <ol className="space-y-8" role="list">
        {steps.map((step) => (
          <li key={step.number} className="flex gap-4">
            <span className="step-number" aria-hidden="true">{step.number}</span>
            <div className="flex-1 pt-1">
              <h3 className="font-display text-xl mb-2 text-charcoal">{step.title}</h3>
              <p className="text-gray-700 dark:text-gray-300 mb-3 leading-relaxed">{step.description}</p>
              {(step.time || step.tips) && (
                <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400">
                  {step.time && (
                    <span className="flex items-center gap-1">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                      {step.time}
                    </span>
                  )}
                  {step.tips && step.tips.map((tip, i) => (
                    <span key={i} className="flex items-center gap-1 bg-amber-50 dark:bg-amber-900/30 text-amber-800 dark:text-amber-200 px-3 py-1 rounded-full">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
                      {tip}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}

function PrintButton() {
  const [isPrinting, setIsPrinting] = useState(false)
  const handlePrint = () => {
    setIsPrinting(true)
    window.print()
    setTimeout(() => setIsPrinting(false), 1000)
  }
  return (
    <button onClick={handlePrint} className="btn btn-secondary no-print" disabled={isPrinting}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
      {isPrinting ? 'Preparing...' : 'Print Recipe'}
    </button>
  )
}

export default function RecipeClient({ recipe, relatedRecipes }: RecipeClientProps) {
  const [servings, setServings] = useState(parseInt(recipe.servings) || 4)
  const baseServings = parseInt(recipe.servings) || 4
  const factor = servings / baseServings

  return (
    <main id="main-content" className="container py-12">
      <div className="grid lg:grid-cols-4 gap-8">
        {/* Recipe Body */}
        <div className="lg:col-span-3 space-y-8">
          {/* Meta & Actions */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-gray-200 dark:border-gray-700 no-print">
            <div className="flex flex-wrap gap-2">
              {recipe.tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/recipes?tag=${tag.toLowerCase().replace(/\s+/g, '-')}`}
                  className={`tag tag-${recipe.cuisine.toLowerCase().includes('trinidadian') ? 'coral' : recipe.cuisine.toLowerCase().includes('jamaican') ? 'teal' : 'amber'}`}
                >
                  {tag}
                </Link>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <PrintButton />
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(recipe.title)}&url=${encodeURIComponent(typeof window !== 'undefined' ? window.location.href : '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
                aria-label="Share on Twitter"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.69L0 2.25h3.26l3.56 4.68 1.485-1.95 4.59 6.23 7.744-10.476z"/></svg>
              </a>
            </div>
          </div>

          {/* Serving Scaler */}
          <div className="flex items-center gap-4 p-4 bg-sand rounded-lg no-print">
            <label htmlFor="servings-input" className="font-medium text-charcoal">Servings:</label>
            <input
              type="number"
              id="servings-input"
              min="1"
              max="50"
              value={servings}
              onChange={(e) => setServings(Math.max(1, parseInt(e.target.value) || 1))}
              className="w-20 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-center focus-visible"
              aria-label="Number of servings"
            />
            <span className="text-sm text-gray-600 dark:text-gray-400">
              {factor !== 1 && `(${factor.toFixed(1)}× original)`}
            </span>
          </div>

          {/* Ingredients */}
          <IngredientList recipe={recipe} servings={servings} />

          {/* Steps */}
          <Steps steps={recipe.steps} />

          {/* Notes */}
          {recipe.notes && recipe.notes.length > 0 && (
            <div className="card p-6 bg-teal-50 dark:bg-teal-900/20 border-teal-200 dark:border-teal-800">
              <h2 className="font-display text-2xl mb-4 text-teal-900 dark:text-teal-100">Notes & Tips</h2>
              <ul className="space-y-2" role="list">
                {recipe.notes.map((note, i) => (
                  <li key={i} className="flex gap-3 text-teal-800 dark:text-teal-200">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Author & Dates */}
          <div className="flex items-center gap-4 p-6 bg-sand rounded-lg no-print">
            <div className="w-12 h-12 rounded-full bg-teal-100 dark:bg-teal-900 flex items-center justify-center">
              <span className="font-display text-xl text-teal-700 dark:text-teal-300">CS</span>
            </div>
            <div>
              <p className="font-medium text-charcoal">Caribbean Spice & Spirit</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Published {format(new Date(recipe.publishedDate), 'MMMM d, yyyy')}
                {recipe.updatedDate && ` · Updated ${format(new Date(recipe.updatedDate), 'MMMM d, yyyy')}`}
              </p>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="lg:col-span-1 space-y-6">
          {/* Nutrition */}
          {recipe.nutrition && (
            <div className="card p-6 sticky top-24">
              <h2 className="font-display text-xl mb-4">Nutrition (per serving)</h2>
              <dl className="space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  <dt className="text-gray-600 dark:text-gray-400">Calories</dt>
                  <dd className="font-medium text-charcoal text-right">{recipe.nutrition.calories} kcal</dd>
                  <dt className="text-gray-600 dark:text-gray-400">Protein</dt>
                  <dd className="font-medium text-charcoal text-right">{recipe.nutrition.protein}g</dd>
                  <dt className="text-gray-600 dark:text-gray-400">Carbs</dt>
                  <dd className="font-medium text-charcoal text-right">{recipe.nutrition.carbs}g</dd>
                  <dt className="text-gray-600 dark:text-gray-400">Fat</dt>
                  <dd className="font-medium text-charcoal text-right">{recipe.nutrition.fat}g</dd>
                  <dt className="text-gray-600 dark:text-gray-400">Fiber</dt>
                  <dd className="font-medium text-charcoal text-right">{recipe.nutrition.fiber}g</dd>
                  <dt className="text-gray-600 dark:text-gray-400">Sodium</dt>
                  <dd className="font-medium text-charcoal text-right">{recipe.nutrition.sodium}mg</dd>
                </div>
              </dl>
              <p className="text-xs text-gray-500 dark:text-gray-500 mt-4">
                Estimated values. Actual nutrition may vary.
              </p>
            </div>
          )}

          {/* Related Recipes */}
          {relatedRecipes.length > 0 && (
            <div className="card p-6 sticky top-24">
              <h2 className="font-display text-xl mb-4">More {recipe.cuisine} Recipes</h2>
              <ul className="space-y-3" role="list">
                {relatedRecipes.map((related) => (
                  <li key={related.slug}>
                    <Link href={`/recipes/${related.slug}`} className="flex gap-3 group">
                      {related.image && <img
                        src={related.image}
                        alt=""
                        className="w-16 h-16 object-cover rounded-lg"
                        loading="lazy"
                      />}
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-charcoal group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors truncate">{related.title}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{related.time}</p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>

      {/* Print-only version */}
      <div className="print-only container py-8">
        <h1 className="font-display text-4xl text-center mb-2">{recipe.title}</h1>
        <p className="text-center text-gray-600 mb-8">{recipe.description}</p>
        <div className="grid grid-cols-3 gap-4 mb-8 text-center">
          <div><p className="font-medium">{recipe.time}</p><p className="text-sm text-gray-600">Time</p></div>
          <div><p className="font-medium">{recipe.servings} servings</p><p className="text-sm text-gray-600">Yield</p></div>
          <div><p className="font-medium capitalize">{recipe.difficulty}</p><p className="text-sm text-gray-600">Difficulty</p></div>
        </div>
        <IngredientList recipe={recipe} servings={servings} />
        <Steps steps={recipe.steps} />
        {recipe.notes && recipe.notes.length > 0 && (
          <div className="mt-8">
            <h2 className="font-display text-2xl mb-4">Notes</h2>
            <ul className="space-y-2">
              {recipe.notes.map((note, i) => (
                <li key={i} className="flex gap-2">• {note}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </main>
  )
}