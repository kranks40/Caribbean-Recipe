'use client'

import { useState, type FormEvent } from 'react'

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'fallback' | 'error'>('idle')
  const [draft, setDraft] = useState('')

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    setStatus('sending')
    try {
      const response = await fetch('/api/contact', { method: 'POST', body: data })
      if (response.ok) {
        form.reset()
        setStatus('sent')
      } else if (response.status === 503) {
        const subject = String(data.get('subject') || 'General inquiry')
        const body = String(data.get('message') || '') + '\n\n' + String(data.get('name') || '') + '\n' + String(data.get('email') || '')
        setDraft('mailto:makmon1473@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body))
        setStatus('fallback')
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="contact-field-row">
        <label>Your name<input name="name" autoComplete="name" placeholder="Full name" required maxLength={100} /></label>
        <label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} /></label>
      </div>
      <label>Topic
        <select name="subject" required defaultValue="">
          <option value="" disabled>Select a topic</option>
          <option>Recipe question</option>
          <option>Share a food story</option>
          <option>Partnership or press</option>
          <option>Correction or technical issue</option>
          <option>General inquiry</option>
        </select>
      </label>
      <label>Message<textarea name="message" rows={6} placeholder="Tell us a little more..." required maxLength={5000} /></label>
      <div className="contact-honeypot" aria-hidden="true"><label>Leave blank<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <button type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Preparing message...' : 'Send message'}</button>
      <div role="status" aria-live="polite">
        {status === 'sent' && <p>Your message has been sent. Thank you for getting in touch.</p>}
        {status === 'fallback' && <p>Email delivery is currently unavailable here. <a href={draft}>Open your email app to send this message</a>.</p>}
        {status === 'error' && <p>We couldn’t send your message. Please try again or email us directly.</p>}
      </div>
    </form>
  )
}
