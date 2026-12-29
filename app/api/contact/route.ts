import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const data = await request.formData()
    const field = (name: string) => typeof data.get(name) === 'string' ? String(data.get(name)).trim() : ''
    const name = field('name')
    const email = field('email')
    const subject = field('subject')
    const message = field('message')
    if (field('website')) return NextResponse.json({ error: 'Invalid submission' }, { status: 400 })
    if (!name || name.length > 100 || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        !subject || subject.length > 100 || !message || message.length > 5000) {
      return NextResponse.json({ error: 'Please check the required fields.' }, { status: 400 })
    }
    const key = process.env.RESEND_API_KEY
    const from = process.env.CONTACT_FROM_EMAIL
    if (!key || !from) return NextResponse.json({ error: 'Email delivery is unavailable.' }, { status: 503 })
    const result = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from, to: ['makmon1473@gmail.com'], reply_to: email,
        subject: 'Caribbean Spice & Spirit: ' + subject.replace(/[\r\n]/g, ' '),
        text: 'From: ' + name + ' <' + email + '>\n\n' + message,
      }),
    })
    if (!result.ok) return NextResponse.json({ error: 'Email delivery is unavailable.' }, { status: 503 })
    return NextResponse.json({ message: 'Message sent.' })
  } catch {
    return NextResponse.json({ error: 'Email delivery is unavailable.' }, { status: 503 })
  }
}
