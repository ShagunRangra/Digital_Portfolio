// Vercel serverless function: sends contact form messages through Resend.
// The API key stays on the server and is never shipped to the browser.

const TO = 'shagunrangra9@gmail.com'
const DEFAULT_FROM = 'Portfolio <onboarding@resend.dev>'
const LIMITS = { name: 100, email: 200, subject: 150, message: 1500 }

// Best-effort throttle: 5 messages per address per 10 minutes, per server instance.
const hits = new Map()
function tooMany(ip) {
  const now = Date.now()
  const recent = (hits.get(ip) || []).filter((t) => now - t < 600_000)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > 5
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Use POST.' })
  }

  let data
  try {
    data = typeof req.body === 'string' ? JSON.parse(req.body) : req.body
  } catch {
    data = null
  }
  if (!data || typeof data !== 'object') return res.status(400).json({ error: 'Invalid request.' })

  // Honeypot: people never see this field, bots tend to fill it.
  if (data.company) return res.status(200).json({ ok: true })

  const v = {}
  for (const [key, max] of Object.entries(LIMITS)) {
    v[key] = typeof data[key] === 'string' ? data[key].trim() : ''
    if (!v[key] || v[key].length > max) return res.status(400).json({ error: `Check the ${key} field.` })
  }
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]{2,}$/.test(v.email)) {
    return res.status(400).json({ error: 'Check the email field.' })
  }

  const ip = String(req.headers['x-forwarded-for'] || 'unknown').split(',')[0].trim()
  if (tooMany(ip)) return res.status(429).json({ error: 'Too many messages. Try again in a few minutes.' })

  const key = process.env.RESEND_API_KEY
  if (!key) {
    console.error('RESEND_API_KEY is not set')
    return res.status(500).json({ error: 'Direct sending is not set up yet.' })
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || DEFAULT_FROM,
        to: [TO],
        reply_to: v.email,
        subject: `Portfolio: ${v.subject.replace(/[\r\n]+/g, ' ')}`,
        text: `${v.message}\n\nFrom: ${v.name}\nEmail: ${v.email}`,
      }),
    })
    if (!response.ok) {
      console.error('Resend error', response.status, await response.text())
      return res.status(502).json({ error: 'The message could not be sent.' })
    }
    return res.status(200).json({ ok: true })
  } catch (err) {
    console.error('Resend request failed', err)
    return res.status(502).json({ error: 'The message could not be sent.' })
  }
}
