import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service | Caribbean Spice & Spirit',
  description: 'Terms and conditions for using Caribbean Spice & Spirit.',
}

export default function TermsPage() {
  return (
    <main id="main-content" className="container py-16 max-w-4xl">
      <h1 className="font-display text-4xl mb-6">Terms of Service</h1>
      <p className="text-sm text-gray-500 mb-8">Last updated: December 26, 2026</p>

      <div className="prose prose-lg dark:prose-invert max-w-none space-y-6">
        <p>
          Welcome to Caribbean Spice & Spirit. By accessing our website, you agree to comply with and be bound by the following terms and conditions of use.
        </p>

        <h2>License to Use</h2>
        <p>
          Unless otherwise stated, Caribbean Spice & Spirit owns the intellectual property rights for all material on the site. You may view and/or print pages for your own personal use subject to restrictions set in these terms and conditions.
        </p>
        <p>You must not:</p>
        <ul>
          <li>Republish material from this website without credit</li>
          <li>Sell, rent, or sub-license material from this website</li>
          <li>Reproduce, duplicate, or copy material from this website for commercial purposes</li>
        </ul>

        <h2>Recipe Accuracy</h2>
        <p>
          While we strive for accuracy, recipes are provided &quot;as is&quot; and without warranty. We are not responsible for any adverse reactions or culinary failures resulting from following our recipes. Always use caution when handling spicy ingredients or using kitchen equipment.
        </p>

        <h2>User Content</h2>
        <p>
          If you leave comments or submit recipes to us, you grant Caribbean Spice & Spirit a non-exclusive license to use, reproduce, and edit any of your comments or submissions in any form or media.
        </p>

        <h2>Disclaimer</h2>
        <p>
          To the maximum extent permitted by applicable law, we exclude all representations, warranties, and conditions relating to our website and the use of this website.
        </p>

        <h2>Contact Us</h2>
        <p>
          If you have any questions about our Terms of Service, please contact us at <a href="mailto:hello@caribbeanspiceandspirit.com">hello@caribbeanspiceandspirit.com</a>.
        </p>
      </div>
    </main>
  )
}