import { useState } from 'react'
import { Copy, Mail, Phone, Send } from 'lucide-react'
import { profile, whatsappLink } from '../data/content'
import { GithubIcon, LinkedinIcon, WhatsappIcon } from './Icons'

const empty = { name: '', email: '', subject: '', message: '' }

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Enter a valid email address, like name@example.com.'
  if (v.subject.trim().length < 3) e.subject = 'Enter a subject of at least 3 characters.'
  if (v.message.trim().length < 10) e.message = 'Write a message of at least 10 characters.'
  return e
}

const cards = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, Icon: Mail },
  { label: 'Phone', value: profile.phone, href: profile.phoneHref, Icon: Phone },
  { label: 'WhatsApp', value: 'Message on WhatsApp', href: whatsappLink(), Icon: WhatsappIcon, external: true },
]

export default function Contact() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('')
  const [sending, setSending] = useState(false)
  const [trap, setTrap] = useState('')

  const onChange = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    setErrors((er) => ({ ...er, [name]: undefined }))
    setStatus('')
  }

  const body = () => `${values.message.trim()}\n\nFrom: ${values.name.trim()}\nReply to: ${values.email.trim()}`

  const check = () => {
    const found = validate(values)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      document.getElementById(`f-${first}`).focus()
      setStatus('')
    }
    return !first
  }

  const sendDirect = async () => {
    if (sending || !check()) return
    setSending(true)
    setStatus('Sending your message…')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, company: trap }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || !data.ok) throw new Error(data.error || 'The message could not be sent.')
      setValues(empty)
      setStatus('Message sent. Thank you for reaching out.')
    } catch (err) {
      const reason = err instanceof TypeError ? 'Check your internet connection.' : err.message
      setStatus(`Not sent. ${reason} Your text is still here, so you can use Gmail, WhatsApp or Copy below.`)
    } finally {
      setSending(false)
    }
  }

  const openIn = (via) => {
    if (!check()) return
    const su = encodeURIComponent(values.subject.trim())
    if (via === 'gmail') {
      window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}&su=${su}&body=${encodeURIComponent(body())}`, '_blank', 'noopener')
      setStatus('Gmail is opening in a new tab. Press Send there to deliver your message.')
    } else {
      window.open(whatsappLink(`${values.subject.trim()}\n\n${body()}`), '_blank', 'noopener')
      setStatus('WhatsApp is opening. Press Send there to deliver your message.')
    }
  }

  const copy = async () => {
    if (!check()) return
    try {
      await navigator.clipboard.writeText(`To: ${profile.email}\nSubject: ${values.subject.trim()}\n\n${body()}`)
      setStatus('Message copied. Paste it into any email and send it.')
    } catch {
      setStatus(`Copying is blocked in this browser. Please email ${profile.email} directly.`)
    }
  }

  const field = (name, label, props = {}) => {
    const Tag = props.rows ? 'textarea' : 'input'
    return (
      <div className={props.rows || name === 'subject' ? 'sm:col-span-2' : ''}>
        <label htmlFor={`f-${name}`} className="mb-1.5 block text-sm font-semibold">{label}</label>
        <Tag
          id={`f-${name}`}
          name={name}
          value={values[name]}
          onChange={onChange}
          required
          aria-invalid={Boolean(errors[name])}
          aria-describedby={errors[name] ? `e-${name}` : undefined}
          className="field"
          {...props}
        />
        {errors[name] && <p id={`e-${name}`} className="mt-1.5 text-sm text-red-700 dark:text-red-300">{errors[name]}</p>}
      </div>
    )
  }

  return (
    <section id="contact" className="section bg-blush">
      <div className="wrap grid gap-12 lg:grid-cols-[.9fr_1.1fr]">
        <div>
          <h2 className="h2">Let's Create Something Meaningful Together.</h2>
          <p className="mt-5 text-lg leading-relaxed text-charcoal/80">
            I'm always open to connecting with professionals, exploring opportunities, collaborating on ideas, and learning from new experiences.
          </p>

          <ul className="mt-8 space-y-3">
            {cards.map(({ label, value, href, Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external && { target: '_blank', rel: 'noreferrer' })}
                  className="group flex items-center gap-4 rounded-2xl bg-cream p-4 transition hover:translate-x-1 hover:shadow-soft"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-wine text-paper"><Icon size={19} /></span>
                  <span className="min-w-0">
                    <span className="block text-sm text-charcoal/65">{label}</span>
                    <span className="block break-all font-semibold group-hover:text-burgundy">{value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-5 flex flex-wrap gap-3">
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn-primary"><LinkedinIcon /> LinkedIn</a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="btn-outline bg-cream"><GithubIcon /> GitHub</a>
          </div>
        </div>

        <form
          noValidate
          onSubmit={(e) => { e.preventDefault(); sendDirect() }}
          className="self-start rounded-[2rem] bg-cream p-6 shadow-soft sm:p-9"
        >
          <h3 className="text-2xl text-burgundy">Send me a message</h3>
          <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
            Your message goes straight to my inbox, and I can reply to the email you enter.
          </p>
          <input
            type="text"
            name="company"
            value={trap}
            onChange={(e) => setTrap(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {field('name', 'Name', { autoComplete: 'name' })}
            {field('email', 'Email', { type: 'email', autoComplete: 'email' })}
            {field('subject', 'Subject', { maxLength: 150 })}
            {field('message', 'Message', { rows: 5, maxLength: 1500 })}
          </div>

          <button type="submit" disabled={sending} className="btn-primary mt-6 w-full disabled:cursor-wait disabled:opacity-60">
            <Send size={16} aria-hidden="true" /> {sending ? 'Sending…' : 'Send message'}
          </button>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            <button type="button" onClick={() => openIn('gmail')} className="btn-outline !px-3"><Mail size={16} aria-hidden="true" /> Use Gmail</button>
            <button type="button" onClick={() => openIn('whatsapp')} className="btn-outline !px-3"><WhatsappIcon size={16} /> WhatsApp</button>
            <button type="button" onClick={copy} className="btn-outline !px-3"><Copy size={16} aria-hidden="true" /> Copy</button>
          </div>
          <p role="status" className="mt-4 text-sm leading-relaxed text-burgundy">{status}</p>
        </form>
      </div>
    </section>
  )
}
