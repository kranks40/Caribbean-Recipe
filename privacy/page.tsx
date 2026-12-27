import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy | Caribbean Spice & Spirit',
  description: 'Privacy Policy for Caribbean Spice & Spirit. Learn how we collect, use, and protect your information.',
}

export default function PrivacyPage() {
  return (
    <main id="main-content" className="container py-16 max-w-4xl">
      <h1 className="font-display text-4xl mb-6">Privacy Policy</h1>
      <p className="text-sm text-gray-500 mb-8">Last updated: December 26, 2026</p>

      <div className="prose prose-lg dark:prose-invert max-w-none space-y-6">
        <p>
          At Caribbean Spice & Spirit, accessible from caribbeanspiceandspirit.com, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by Caribbean Spice & Spirit and how we use it.
        </p>

        <h2>Information We Collect</h2>
        <p>
          When you subscribe to our newsletter or fill out our contact form, we collect personal information such as your name and email address. We also collect anonymous usage data via analytics tools to improve our website experience.
        </p>

        <h2>How We Use Your Information</h2>
        <p>We use the information we collect in various ways, including:</p>
        <ul>
          <li>Providing, operating, and maintaining our website</li>
          <li>Sending you weekly newsletters, recipes, and updates (if subscribed)</li>
          <li>Responding to your comments, questions, and customer service requests</li>
          <li>Analyzing how you use our website to improve user experience</li>
        </ul>

        <h2>Cookies and Web Beacons</h2>
        <p>
          Like any other website, Caribbean Spice & Spirit uses cookies to store visitor preferences and record information on pages the user accesses. You can choose to disable cookies through your individual browser options.
        </p>

        <h2>Third-Party Privacy Policies</h2>
        <p>
          Our Privacy Policy does not apply to other advertisers or websites. We advise you to consult the respective Privacy Policies of these third-party servers for more detailed information.
        </p>

        <h2>Contact Us</h2>
        <p>
          If you have additional questions or require more information about our Privacy Policy, do not hesitate to contact us at <a href="mailto:hello@caribbeanspiceandspirit.com">hello@caribbeanspiceandspirit.com</a>.
        </p>
      </div>
    </main>
  )
}