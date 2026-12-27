'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import type { Recipe } from '@/lib/recipes'

type Filter = { name: string; slug: string; count?: number }
const normalize = (s: string) => s.toLowerCase().replace(/\s+/g, '-')

export default function RecipesClient({ recipes, cuisines, categories, diets }: {
  recipes: Recipe[]; cuisines: Filter[]; categories: Filter[]; diets: Filter[]
}) {
  const [cuisine, setCuisine] = useState('all')
  const [category, setCategory] = useState('all')
  const [diet, setDiet] = useState('all')
  const [tag, setTag] = useState('all')
  const [savedOnly, setSavedOnly] = useState(false)
  const [saved, setSaved] = useState<string[]>([])
  useEffect(() => {
    const sync = () => {
      const params = new URLSearchParams(window.location.search)
      setCuisine(params.get('cuisine') || 'all')
      setCategory(params.get('category') || 'all')
      setTag(params.get('tag') || 'all')
      setSavedOnly(params.get('saved') === '1')
      try {
        const value: unknown = JSON.parse(localStorage.getItem('caribbean-spice-saved-recipes') || '[]')
        setSaved(Array.isArray(value) ? value.filter((v): v is string => typeof v === 'string') : [])
      } catch { setSaved([]) }
    }
    sync()
    window.addEventListener('popstate', sync)
    window.addEventListener('storage', sync)
    return () => { window.removeEventListener('popstate', sync); window.removeEventListener('storage', sync) }
  }, [])
  const matches = recipes.filter(r => {
    const tags = r.tags.map(normalize)
    return (cuisine === 'all' || normalize(r.cuisine) === cuisine)
      && (category === 'all' || tags.includes(category) || (category === 'drinks' && tags.includes('drink')) || (category === 'sauces' && tags.includes('condiment')))
      && (diet === 'all' || tags.includes(diet))
      && (tag === 'all' || tags.includes(tag))
      && (!savedOnly || saved.includes(r.slug))
  })
  function clear() { setCuisine('all'); setCategory('all'); setDiet('all'); setTag('all'); setSavedOnly(false); window.history.replaceState(null, '', '/recipes') }
  function choose(kind: 'cuisine' | 'category' | 'diet', value: string) {
    if (kind === 'cuisine') setCuisine(value)
    if (kind === 'category') setCategory(value)
    if (kind === 'diet') setDiet(value)
    setTag('all')
    const params = new URLSearchParams()
    const nextCuisine = kind === 'cuisine' ? value : cuisine
    const nextCategory = kind === 'category' ? value : category
    if (nextCuisine !== 'all') params.set('cuisine', nextCuisine)
    if (nextCategory !== 'all') params.set('category', nextCategory)
    if (savedOnly) params.set('saved', '1')
    window.history.replaceState(null, '', '/recipes' + (params.size ? '?' + params.toString() : ''))
  }
  return (
    <>
      <section className="py-6 bg-white border-b border-gray-200 no-print" aria-label="Recipe filters">
        <div className="container recipe-filters">
          {([['Cuisine', cuisines, cuisine, 'cuisine'], ['Meal', categories, category, 'category'], ['Diet', diets, diet, 'diet']] as const).map(([label, options, value, kind]) => (
            <div key={label} className="filter-row" role="group" aria-label={'Filter by ' + label}>
              <strong>{label}</strong>
              {options.map(option => <button key={option.slug} type="button" aria-pressed={value === option.slug} onClick={() => choose(kind, option.slug)}>{option.name}{option.count !== undefined ? ' (' + option.count + ')' : ''}</button>)}
            </div>
          ))}
          <div className="filter-row">
            <button type="button" aria-pressed={savedOnly} onClick={() => {
              const params = new URLSearchParams(window.location.search)
              if (savedOnly) params.delete('saved'); else params.set('saved', '1')
              setSavedOnly(!savedOnly)
              window.history.replaceState(null, '', '/recipes' + (params.size ? '?' + params.toString() : ''))
            }}>Saved recipes</button>
          </div>
          {tag !== 'all' && <button className="filter-clear" onClick={clear}>Clear tag: {tag} &times;</button>}
        </div>
      </section>
      <section className="py-12">
        <div className="container">
          <p className="mb-5">{matches.length} {matches.length === 1 ? 'recipe' : 'recipes'}</p>
          <div className="library-grid">
            {matches.map(recipe => (
              <article key={recipe.slug} className="library-card">
                <Link href={'/recipes/' + recipe.slug}>
                  {recipe.image && <img src={recipe.image} alt={recipe.title} loading="lazy" />}
                  <div className="library-copy">
                    <span className="showcase-label">{recipe.cuisine}</span>
                    <h2>{recipe.title}</h2>
                    <p>{recipe.description}</p>
                    <small>{recipe.time} · {recipe.servings} servings</small>
                  </div>
                </Link>
              </article>
            ))}
          </div>
          {!matches.length && <div className="py-12"><p>{savedOnly ? 'No saved recipes match these filters.' : 'No recipes match your filters.'}</p><button className="filter-clear" onClick={clear}>Clear filters</button></div>}
        </div>
      </section>
    </>
  )
}
