'use client'

import { useState } from 'react'
import { recipeVideos } from '@/lib/recipe-videos'

export default function RecipeVideo({ slug, image }: { slug: string; image: string }) {
  const [playing, setPlaying] = useState(false)
  const video = recipeVideos[slug]
  if (!video) return null
  return (
    <section className="recipe-video card p-6 no-print" aria-labelledby="recipe-video-title">
      <p className="recipe-video-eyebrow">Cooking video</p>
      <h2 id="recipe-video-title" className="font-display text-2xl mb-4">Watch &amp; Learn</h2>
      <div className="recipe-video-frame">
        {playing ? (
          <iframe
            src={'https://www.youtube-nocookie.com/embed/' + video.id + '?autoplay=1&rel=0'}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button type="button" className="recipe-video-play" onClick={() => setPlaying(true)} aria-label={'Play ' + video.title}>
            {image && <img src={image} alt="" />}
            <span className="recipe-video-play-icon" aria-hidden="true">&#9654;</span>
            <span className="recipe-video-play-text">Play cooking video</span>
          </button>
        )}
      </div>
      <p className="recipe-video-name">{video.title}</p>
      <p className="recipe-video-credit">Video by <a href={video.authorUrl} target="_blank" rel="noopener noreferrer">{video.author}</a></p>
      <a className="recipe-video-link" href={'https://www.youtube.com/watch?v=' + video.id} target="_blank" rel="noopener noreferrer">Watch on YouTube <span aria-hidden="true">&rarr;</span></a>
      <p className="recipe-video-note">The video may use different ingredients or methods. Follow the recipe above for quantities.</p>
    </section>
  )
}
