import { Metadata } from 'next'
import ContactForm from './ContactForm'

export const metadata: Metadata = {
  title: 'Contact Us | Caribbean Spice & Spirit',
  description: 'Get in touch with Caribbean Spice & Spirit about recipes, collaborations, and Caribbean food stories.',
}

const connections = [
  { label: 'Email', value: 'makmon1473@gmail.com', href: 'mailto:makmon1473@gmail.com', description: 'Send us a note anytime.' },
  { label: 'WhatsApp', value: '+1 473 405 4337', href: 'https://wa.me/14734054337', description: 'Start a conversation on WhatsApp.' },
  { label: 'Instagram', value: '@oasis_venture', href: 'https://www.instagram.com/oasis_venture/', description: 'Follow our Caribbean food stories.' },
]

export default function ContactPage() {
  return (
    <main id="main-content" className="contact-page">
      <header className="contact-hero" aria-labelledby="contact-hero-title">
        <div className="contact-hero-copy">
          <p className="contact-eyebrow">Caribbean Spice &amp; Spirit</p>
          <h1 id="contact-hero-title">Let’s talk food.</h1>
          <p>Have a recipe question, a family food story, or an idea to share? We’d love to hear from you.</p>
          <a className="contact-hero-link" href="#send-message">Write a message <span aria-hidden="true">&#8595;</span></a>
        </div>
        <div className="contact-hero-image">
          <img src="/images/recipes/jerk-chicken-feature.webp" alt="Caribbean jerk chicken ready to serve" fetchPriority="high" />
        </div>
      </header>
      <section className="contact-workspace" aria-label="Contact options">
        <div className="contact-layout">
          <div className="contact-form-panel" id="send-message">
            <p className="contact-eyebrow">Send a note</p>
            <h2>Share your message</h2>
            <p className="contact-intro">Choose a topic and tell us what’s on your mind.</p>
            <ContactForm />
          </div>
          <aside className="contact-channels" aria-labelledby="contact-channels-title">
            <p className="contact-eyebrow">Stay in touch</p>
            <h2 id="contact-channels-title">Find us here</h2>
            <div className="contact-channel-list">
              {connections.map((channel) => (
                <a className="contact-channel" key={channel.label} href={channel.href}
                  target={channel.label === 'Email' ? undefined : '_blank'}
                  rel={channel.label === 'Email' ? undefined : 'noopener noreferrer'}>
                  <span className="contact-channel-label">{channel.label}</span>
                  <strong>{channel.value}</strong>
                  <span>{channel.description}</span>
                  <span className="contact-channel-arrow" aria-hidden="true">&#8599;</span>
                </a>
              ))}
            </div>
          </aside>
        </div>
      </section>
      {/* FAQ */}
      <section className="py-20 contact-faq" aria-labelledby="faq-title">
        <div className="container">
          <h2 id="faq-title" className="font-display text-3xl md:text-4xl text-center mb-12">Common Questions</h2>
          <div className="max-w-3xl mx-auto space-y-4">
            {[
              {
                q: 'Can I substitute habanero for scotch bonnet?',
                a: 'Yes, but the flavor differs. Habaneros are more citrusy, less floral. Use 3/4 the amount — they\'re slightly hotter. For authentic flavor, seek frozen scotch bonnets at Caribbean markets.'
              },
              {
                q: 'Why do your recipes use weight for some ingredients and volume for others?',
                a: 'We use weight (grams) for flour, sugar, and butter — where precision matters for texture. Volume (cups) for liquids, herbs, and spices where small variations don\'t change the outcome.'
              },
              {
                q: 'Do you have a printable version of recipes?',
                a: 'Yes! Every recipe page has a "Print Recipe" button that gives you a clean, ad-free version with checkboxes for ingredients. It also works with your browser\'s print dialog (Cmd/Ctrl+P).'
              },
              {
                q: 'Can I use your recipes for my restaurant/cookbook/YouTube channel?',
                a: 'Our recipes are for personal, non-commercial use. For commercial licensing, please email us with details about your project. We\'re open to collaboration with proper attribution.'
              },
              {
                q: 'How do I scale a recipe for more/fewer servings?',
                a: 'Use the serving scaler on any recipe page — it adjusts all ingredient amounts automatically. For baking, we recommend sticking closer to the original yield; scaling cakes/breads can affect texture.'
              },
              {
                q: 'My dish didn\'t turn out like the photo. What went wrong?',
                a: 'Check the recipe notes — most common issues are addressed there. Key variables: ingredient freshness (especially spices), oven/grill temperature accuracy, and not rushing marination/resting times. Feel free to email us with specifics!'
              },
            ].map((faq, i) => (
              <details key={i} className="group card p-6">
                <summary className="flex items-center justify-between cursor-pointer list-none font-medium text-charcoal">
                  {faq.q}
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-teal-600 dark:text-teal-400 transition-transform group-open:rotate-180" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
                </summary>
                <p className="text-gray-600 dark:text-gray-400 mt-4 pt-4 border-t border-gray-100 dark:border-gray-800">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}