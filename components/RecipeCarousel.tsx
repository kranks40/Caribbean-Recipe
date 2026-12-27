'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import type { Recipe } from '@/lib/recipes'

type CardRecipe = Pick<Recipe, 'slug' | 'title' | 'description' | 'image' | 'time' | 'servings' | 'cuisine'>
const storageKey = 'caribbean-spice-saved-recipes'

function RecipeTile({ recipe, saved, onSave }: { recipe: CardRecipe; saved: boolean; onSave: () => void }) {
  const [flipped, setFlipped] = useState(false)
  return (
    <article className="showcase-card">
      {flipped ? (
        <div className="showcase-back">
          <span className="showcase-label">{recipe.cuisine}</span>
          <h3>{recipe.title}</h3>
          <p>{recipe.description}</p>
          <p className="showcase-meta">{recipe.time} <span aria-hidden="true">·</span> {recipe.servings} servings</p>
          <Link className="showcase-primary" href={'/recipes/' + recipe.slug}>Read the recipe <span aria-hidden="true">&rarr;</span></Link>
        </div>
      ) : (
        <>
          <Link href={'/recipes/' + recipe.slug} className="showcase-image" aria-label={'Read ' + recipe.title}>
            <img src={recipe.image} alt={recipe.title} loading="lazy" />
          </Link>
          <div className="showcase-copy">
            <span className="showcase-label">{recipe.cuisine}</span>
            <h3><Link href={'/recipes/' + recipe.slug}>{recipe.title}</Link></h3>
            <p className="showcase-meta"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg> {recipe.time} <span aria-hidden="true">·</span> {recipe.servings} servings</p>
          </div>
        </>
      )}
      <div className="showcase-actions">
        <button type="button" onClick={() => setFlipped(!flipped)} aria-label={(flipped ? 'Show photo for ' : 'Quick look at ') + recipe.title} aria-pressed={flipped}>{flipped ? 'Show photo' : 'Quick look'}</button>
        <button type="button" onClick={onSave} aria-pressed={saved} aria-label={(saved ? 'Remove saved recipe ' : 'Save recipe ') + recipe.title}>
          <svg width="19" height="19" viewBox="0 0 24 24" fill={saved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M20.8 8.6c0 4.1-5 8.2-8.8 11.1-3.8-2.9-8.8-7-8.8-11.1a4.8 4.8 0 0 1 8.8-2.7 4.8 4.8 0 0 1 8.8 2.7Z"/></svg>
          {saved ? 'Saved' : 'Save'}
        </button>
      </div>
    </article>
  )
}

export default function RecipeCarousel({ recipes }: { recipes: CardRecipe[] }) {
  const track = useRef<HTMLDivElement>(null)
  const [saved, setSaved] = useState<string[]>([])
  const [edges, setEdges] = useState({ start: true, end: false })
  useEffect(() => {
    const read = () => {
      try {
        const value: unknown = JSON.parse(localStorage.getItem(storageKey) || '[]')
        setSaved(Array.isArray(value) ? value.filter((v): v is string => typeof v === 'string') : [])
      } catch { setSaved([]) }
    }
    read()
    window.addEventListener('storage', read)
    return () => window.removeEventListener('storage', read)
  }, [])
  useEffect(() => {
    const el = track.current
    if (!el) return
    const update = () => setEdges({ start: el.scrollLeft < 2, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2 })
    update()
    el.addEventListener('scroll', update, { passive: true })
    const observer = new ResizeObserver(update)
    observer.observe(el)
    return () => { el.removeEventListener('scroll', update); observer.disconnect() }
  }, [])
  function move(direction: number) {
    const el = track.current
    if (!el) return
    const card = el.querySelector('article')
    const distance = card ? card.getBoundingClientRect().width + 20 : el.clientWidth
    el.scrollBy({ left: direction * distance, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }
  function toggle(slug: string) {
    const next = saved.includes(slug) ? saved.filter(s => s !== slug) : [...saved, slug]
    setSaved(next)
    try { localStorage.setItem(storageKey, JSON.stringify(next)) } catch { /* Saving remains available for this visit. */ }
  }
  return (
    <section className="recipe-showcase" aria-labelledby="showcase-title">
      <div className="showcase-inner">
        <div className="showcase-header">
          <div>
            <p className="showcase-eyebrow">The recipe collection</p>
            <h2 id="showcase-title">From the island kitchen</h2>
            <p>Explore familiar favourites and discover something new to cook.</p>
          </div>
          <div className="showcase-nav" aria-label="Browse recipe cards">
            <button type="button" onClick={() => move(-1)} disabled={edges.start} aria-label="Previous recipes">&larr;</button>
            <button type="button" onClick={() => move(1)} disabled={edges.end} aria-label="Next recipes">&rarr;</button>
          </div>
        </div>
        <div className="showcase-track" ref={track} tabIndex={0} aria-label="Recipe cards">
          {recipes.map(recipe => <RecipeTile key={recipe.slug} recipe={recipe} saved={saved.includes(recipe.slug)} onSave={() => toggle(recipe.slug)} />)}
        </div>
        <div className="showcase-footer"><span>Use Quick look to turn a card over.</span><div className="showcase-links"><Link href="/recipes?saved=1">Saved recipes</Link><Link href="/recipes">Browse all recipes &rarr;</Link></div></div>
      </div>
    </section>
  )
}
