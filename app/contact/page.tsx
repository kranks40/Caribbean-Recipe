import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact Us | Caribbean Spice & Spirit',
  description: 'Get in touch with Caribbean Spice & Spirit. Recipe questions, partnership inquiries, or just want to say hello — we\'d love to hear from you.',
}

export default function ContactPage() {
  return (
    <main id="main-content" className="min-h-screen">
      {/* Hero */}
      <header className="relative py-20 md:py-32 bg-gray-900" aria-labelledby="contact-hero-title">
        <div className="absolute inset-0">
          <img src="/images/contact-hero.svg" alt="" className="w-full h-full object-cover opacity-30" />
        </div>
        <div className="relative container">
          <h1 id="contact-hero-title" className="font-display text-4xl md:text-5xl lg:text-6xl font-medium text-white mb-4">
            Get In Touch
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl">
            Recipe questions? Partnership ideas? Found a typo? Want to share your grandmother\&apos;s callaloo technique? We read every message.
          </p>
        </div>
      </header>

      {/* Contact Form */}
      <section className="py-20" aria-labelledby="contact-form-title">
        <div className="container">
          <div className="max-w-2xl mx-auto">
            <h2 id="contact-form-title" className="font-display text-3xl md:text-4xl text-center mb-8">Send a Message</h2>
            <form action="/api/contact" method="POST" className="space-y-6" noValidate>
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-charcoal mb-2">
                  Name <span className="text-coral-reef" aria-hidden="true">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 focus-visible text-base"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-charcoal mb-2">
                  Email <span className="text-coral-reef" aria-hidden="true">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 focus-visible text-base"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-charcoal mb-2">
                  Subject
                </label>
                <select
                  id="subject"
                  name="subject"
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 focus-visible text-base"
                >
                  <option value="">Choose a topic</option>
                  <option value="recipe-question">Recipe Question</option>
                  <option value="correction">Correction / Typo</option>
                  <option value="partnership">Partnership / Collaboration</option>
                  <option value="press">Press / Media</option>
                  <option value="technical">Technical Issue</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-charcoal mb-2">
                  Message <span className="text-coral-reef" aria-hidden="true">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 focus-visible text-base resize-y"
                  placeholder="Tell us what's on your mind..."
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary w-full py-3 text-lg">
                Send Message
              </button>

              <p className="text-center text-sm text-gray-500 dark:text-gray-500">
                We typically respond within 2 business days. For urgent recipe questions, check the recipe notes first — most answers are there!
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Other Ways to Connect */}
      <section className="py-20 bg-white" aria-labelledby="connect-title">
        <div className="container">
          <h2 id="connect-title" className="font-display text-3xl md:text-4xl text-center mb-12">Other Ways to Connect</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center p-6 card">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-teal-100 dark:bg-teal-900 flex items-center justify-center">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-teal-600 dark:text-teal-400" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              </div>
              <h3 className="font-display text-xl mb-2">Email Us Directly</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">For detailed recipe questions or partnership proposals.</p>
              <a href="mailto:hello@caribbeanspiceandspirit.com" className="btn btn-secondary inline-block">hello@caribbeanspiceandspirit.com</a>
            </div>

            <div className="text-center p-6 card">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-coral-100 dark:bg-coral-900 flex items-center justify-center">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" className="text-coral-reef" aria-hidden="true"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-.127-.28-.25-.57-.38-.85-.13-.29-.26-.58-.39-.87-.13-.3-.26-.6-.38-.9-.13-.3-.27-.6-.4-.9-.12-.29-.25-.58-.38-.87-.13-.29-.27-.59-.4-.89-.14-.31-.27-.62-.39-.92-.12-.3-.25-.6-.38-.9-.12-.3-.26-.6-.39-.92-.13-.3-.27-.61-.4-.92-.14-.32-.27-.63-.39-.95-.12-.3-.25-.6-.38-.9-.12-.3-.26-.6-.39-.92-.13-.3-.27-.61-.4-.93zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm0-10.162c-2.209 0-4 1.79-4 4 0 2.209 1.791 4 4 4s4-1.791 4-4c0-2.21-1.791-4-4-4z"/></svg>
              </div>
              <h3 className="font-display text-xl mb-2">Instagram</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">Daily recipe inspiration, technique videos, and behind-the-scenes.</p>
              <a href="https://instagram.com/caribbeanspiceandspirit" target="_blank" rel="noopener noreferrer" className="btn btn-secondary inline-block">@caribbeanspiceandspirit</a>
            </div>

            <div className="text-center p-6 card">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-amber-100 dark:bg-amber-900 flex items-center justify-center">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" className="text-amber-600 dark:text-amber-400" aria-hidden="true"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg>
              </div>
              <h3 className="font-display text-xl mb-2">Twitter / X</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">Quick tips, recipe links, and Caribbean food conversations.</p>
              <a href="https://twitter.com/caribbeanspice" target="_blank" rel="noopener noreferrer" className="btn btn-secondary inline-block">@caribbeanspice</a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20" aria-labelledby="faq-title">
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