import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'About Us | Caribbean Spice & Spirit',
  description: 'Learn about Caribbean Spice & Spirit — our mission to preserve and share authentic Caribbean recipes and food culture.',
}

const team = [
  {
    name: 'Maria Gonzalez',
    role: 'Founder & Recipe Developer',
    bio: 'Born in Kingston, raised in Miami. Maria learned to cook at her grandmother\'s knee in St. Andrew parish. She\'s tested every recipe on this site at least three times.',
    image: '/images/team/maria-portrait-v5.webp',
  },
  {
    name: 'Kwame Baptiste',
    role: 'Culinary Historian',
    bio: 'Trinidadian food writer and researcher. Kwame documents the oral histories behind Caribbean dishes — the migrations, adaptations, and innovations that shaped each recipe.',
    image: '/images/team/kwame-portrait-v2.webp',
  },
  {
    name: 'Dr. Amara Étienne',
    role: 'Nutrition Consultant',
    bio: 'Haitian-American dietitian specializing in traditional foodways. Amara ensures our recipes honor heritage while supporting modern health goals.',
    image: '/images/team/amara-portrait-v5.webp',
  },
]

const values = [
  {
    icon: '🍳',
    title: 'Tested in Real Kitchens',
    description: 'Every recipe is developed and tested multiple times in home kitchens — not test kitchens with commercial equipment. If it works for us, it works for you.',
  },
  {
    icon: '📖',
    title: 'Respect the Source',
    description: 'We credit the islands, communities, and families these recipes come from. We don\'t "modernize" away the soul of a dish.',
  },
  {
    icon: '🌿',
    title: 'Ingredients Matter',
    description: 'We specify the real ingredients — scotch bonnet, not habanero; pimento wood, not liquid smoke; amaranth callaloo, not spinach. Substitutions are noted, not defaulted.',
  },
  {
    icon: '🤝',
    title: 'Community First',
    description: 'This site exists because home cooks shared their knowledge. We give back: a portion of revenue supports Caribbean culinary education programs.',
  },
]

export default function AboutPage() {
  return (
    <>
    <main id="main-content" className="min-h-screen about-page">
      {/* Hero */}
      <header className="about-hero" aria-labelledby="about-hero-title">
        <img className="about-hero-photo" src="/images/about-hero-v2.webp" alt="" fetchPriority="high" />
        <div className="about-hero-shade" aria-hidden="true" />
        <div className="about-hero-copy">
          <h1 id="about-hero-title">About Caribbean Spice &amp; Spirit</h1>
          <p>Preserving and sharing authentic Caribbean recipes and food culture. Every recipe tested in our kitchen, cooked with love.</p>
        </div>
      </header>

      {/* Mission */}
      <section className="py-20" aria-labelledby="mission-title">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 id="mission-title" className="font-display text-3xl md:text-4xl mb-6">Our Mission</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              Caribbean food is one of the world&apos;s great cuisines — born of migration, shaped by resistance, refined by generations of home cooks who turned scarcity into abundance. Yet too often it&apos;s reduced to &quot;jerk chicken&quot; and &quot;rice and beans&quot; on takeout menus.
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed mt-4">
              We exist to change that. To document the real recipes — the ones passed down in kitchen notebooks, taught by demonstration, remembered by heart. To explain <em>why</em> a technique matters, not just <em>how</em>. To honor the Jamaican Maroons who invented jerk, the Indian indentured laborers who brought roti to Trinidad, the Haitian revolutionaries who fed an army on lalo and rice.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white about-values" aria-labelledby="values-title">
        <div className="container">
          <h2 id="values-title" className="font-display text-3xl md:text-4xl text-center mb-12">What We Believe</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center p-6 about-value">
                <div className="text-5xl mb-4">{value.icon}</div>
                <h3 className="font-display text-xl mb-3">{value.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20" aria-labelledby="team-title">
        <div className="container">
          <h2 id="team-title" className="font-display text-3xl md:text-4xl text-center mb-12">The People Behind the Pots</h2>
          <div className="about-team-grid">
            {team.map((member) => (
              <article key={member.name} className="about-team-card">
                <img src={member.image} alt={"Illustrative portrait for " + member.name} loading="lazy" />
                <div className="about-team-copy">
                  <h3 className="font-display text-xl mb-1">{member.name}</h3>
                  <p className="text-teal-600 font-medium mb-4">{member.role}</p>
                  <p className="text-gray-600 text-sm">{member.bio}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="about-portrait-note">Portraits are AI-generated illustrations.</p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-gray-900 text-white about-story" aria-labelledby="story-title">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 id="story-title" className="font-display text-3xl md:text-4xl mb-6">How It Started</h2>
            <p className="text-teal-100 mb-6 leading-relaxed">
              In 2022, Maria was teaching a cooking class in Miami. A student asked for her jerk chicken recipe. She wrote it down — and realized she&apos;d never measured the allspice. &quot;Three fingers&apos; worth,&quot; her grandmother had said. &quot;Until the ancestors nod.&quot;
            </p>
            <p className="text-teal-100 mb-6 leading-relaxed">
              That moment — the gap between oral tradition and written recipe — became Caribbean Spice & Spirit. We started with five recipes on a Notion page. Now we have hundreds, each tested, documented, and shared with the respect they deserve.
            </p>
            <p className="text-teal-100 mb-8 leading-relaxed">
              We&apos;re still learning. Every recipe we publish teaches us something new about the cuisine we love. Thank you for cooking with us.
            </p>
            <Link href="/recipes" className="btn btn-primary inline-block">
              Explore Recipes
            </Link>
          </div>
        </div>
      </section>
    </main>
    <footer className="about-footer">
      <p>Caribbean Spice &amp; Spirit</p>
      <nav aria-label="About page footer">
        <Link href="/">Home</Link>
        <Link href="/blog">Blog</Link>
        <Link href="/contact">Contact</Link>
      </nav>
    </footer>
    </>
  )
}