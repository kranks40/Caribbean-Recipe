import Link from 'next/link'

const stories = [
  { slug: 'history-of-jerk', title: 'The History of Jerk: From Maroon Communities to Global Phenomenon', image: '/images/blog/jerk-history.svg', category: 'Food history', readTime: '8 min read', matches: ['jerk-chicken', 'jamaican'] },
  { slug: 'scotch-bonnet-guide', title: "Scotch Bonnet Peppers: A Complete Guide to the Caribbean's Favorite Heat", image: '/images/blog/scotch-bonnet.svg', category: 'Ingredient guide', readTime: '6 min read', matches: ['spicy', 'curry', 'pikliz', 'pepper'] },
  { slug: 'rum-cake-tradition', title: "Why Every Caribbean Family Has a Rum Cake Recipe (And Why They're All Different)", image: '/images/blog/rum-cake-tradition.svg', category: 'Culture', readTime: '7 min read', matches: ['rum-cake', 'dessert', 'holiday'] },
  { slug: 'roti-vs-paratha', title: 'Roti, Paratha, Buss-Up-Shut: Understanding Caribbean Flatbreads', image: '/images/blog/roti-types.svg', category: 'Technique', readTime: '5 min read', matches: ['roti', 'doubles', 'trinidadian', 'bread'] },
  { slug: 'callaloo-varieties', title: "Callaloo Confusion: Amaranth, Taro, Spinach - What's Actually in the Pot?", image: '/images/blog/callaloo-varieties.svg', category: 'Ingredient guide', readTime: '6 min read', matches: ['callaloo', 'greens'] },
  { slug: 'pimento-wood-alternatives', title: 'No Pimento Wood? No Problem: Smoking Jerk at Home', image: '/images/blog/pimento-alternatives.svg', category: 'Technique', readTime: '5 min read', matches: ['jerk-chicken', 'grill', 'grilling'] },
]

export default function FoodStories({ slug, cuisine, tags }: { slug: string; cuisine: string; tags: string[] }) {
  const terms = [slug, cuisine.toLowerCase(), ...tags.map(tag => tag.toLowerCase())]
  const ranked = stories.map(story => ({
    ...story,
    score: story.matches.reduce((score, match) => score + (slug === match ? 5 : terms.includes(match) ? 1 : 0), 0),
  })).sort((a, b) => b.score - a.score)
  return (
    <section className="recipe-food-stories no-print" aria-labelledby="food-stories-title">
      <div className="food-stories-heading">
        <div>
          <p className="food-stories-eyebrow">The food journal</p>
          <h2 id="food-stories-title">More to explore</h2>
        </div>
        <Link href="/blog">Visit the journal <span aria-hidden="true">&rarr;</span></Link>
      </div>
      <div className="food-stories-grid">
        {ranked.slice(0, 2).map(story => (
          <Link className="food-story-card" key={story.slug} href={'/blog/' + story.slug}>
            <img src={story.image} alt="" loading="lazy" />
            <div>
              <p className="food-story-meta">{story.category} <span aria-hidden="true">?</span> {story.readTime}</p>
              <h3>{story.title}</h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
