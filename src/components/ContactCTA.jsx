import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { siteConfig } from '../data/projects.js'
import { isSupabaseConfigured, supabase } from '../lib/supabase.js'
import { useReveal } from '../hooks/useReveal.js'
import WindowFrame from './WindowFrame.jsx'

const LIMITS = {
  name: 100,
  business: 120,
  email: 254,
  message: 2000,
}

const SUBMIT_COOLDOWN_MS = 8000
const LAST_SUBMIT_KEY = 'contact_last_submit'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const initialForm = {
  name: '',
  business: '',
  email: '',
  message: '',
  website: '',
}

function stripHtml(value) {
  return String(value)
    .replace(/<[^>]*>/g, '')
    .replace(/[<>]/g, '')
}

function sanitizeField(value, max) {
  return stripHtml(value).replace(/\s+/g, ' ').trim().slice(0, max)
}

function lastSubmitAt() {
  const raw = sessionStorage.getItem(LAST_SUBMIT_KEY)
  const ts = Number(raw)
  return Number.isFinite(ts) ? ts : 0
}

function isCoolingDown() {
  return Date.now() - lastSubmitAt() < SUBMIT_COOLDOWN_MS
}

export default function ContactCTA() {
  const ref = useReveal({ stagger: true })
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const [submitLocked, setSubmitLocked] = useState(() => isCoolingDown())

  const onChange = (event) => {
    const { name, value } = event.target
    const max = LIMITS[name]
    setForm((prev) => ({
      ...prev,
      [name]: max ? value.slice(0, max) : value,
    }))
  }

  const lockSubmitBriefly = () => {
    setSubmitLocked(true)
    window.setTimeout(() => setSubmitLocked(false), SUBMIT_COOLDOWN_MS)
  }

  const fakeSuccess = () => {
    sessionStorage.setItem(LAST_SUBMIT_KEY, String(Date.now()))
    lockSubmitBriefly()
    setForm(initialForm)
    setStatus('success')
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    setErrorMessage('')

    if (form.website.trim()) {
      fakeSuccess()
      return
    }

    if (isCoolingDown()) {
      setStatus('error')
      setErrorMessage('Please wait a few seconds before sending another message.')
      return
    }

    const name = sanitizeField(form.name, LIMITS.name)
    const business = sanitizeField(form.business, LIMITS.business)
    const email = sanitizeField(form.email, LIMITS.email).toLowerCase()
    const message = stripHtml(form.message).trim().slice(0, LIMITS.message)

    if (!name || !email || !message) {
      setStatus('error')
      setErrorMessage('Name, email, and message are required.')
      return
    }

    if (!EMAIL_RE.test(email)) {
      setStatus('error')
      setErrorMessage('Enter a valid email address.')
      return
    }

    if (!isSupabaseConfigured || !supabase) {
      setStatus('error')
      setErrorMessage('Contact form is not configured. Check your .env values.')
      return
    }

    setStatus('loading')
    lockSubmitBriefly()

    const formData = { name, business, email, message }

    try {
      const { error } = await supabase.from('contact_submissions').insert({
        name: formData.name,
        business: formData.business || null,
        email: formData.email,
        message: formData.message,
      })

      if (error) {
        setStatus('error')
        setErrorMessage(error.message || 'Something went wrong. Try WhatsApp instead.')
        return
      }

      sessionStorage.setItem(LAST_SUBMIT_KEY, String(Date.now()))

      try {
        await emailjs.send(
          import.meta.env.VITE_EMAILJS_SERVICE_ID,
          import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
          {
            name: formData.name,
            business: formData.business,
            email: formData.email,
            message: formData.message,
          },
          import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        )
      } catch (emailErr) {
        console.error(emailErr)
      }

      setForm(initialForm)
      setStatus('success')
    } catch (err) {
      setStatus('error')
      setErrorMessage(err?.message || 'Network error. Check your connection and try again.')
    }
  }

  const submitDisabled = status === 'loading' || submitLocked

  return (
    <section id="contact" className="relative scroll-mt-20 px-4 py-20 sm:px-6 sm:py-32">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-hairline to-transparent"
        aria-hidden="true"
      />

      <div ref={ref} className="reveal reveal-stagger mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:items-start lg:gap-16">
          <div className="reveal-item">
            <p className="mb-3 text-[11px] tracking-[0.22em] text-violet uppercase sm:text-xs">
              CONTACT
            </p>
            <h2 className="text-[clamp(1.85rem,4.5vw,3rem)] font-bold tracking-tight text-white">
              Let&apos;s build something that{' '}
              <span className="text-accent glow-text-accent">works</span>.
            </h2>
            <p className="font-body mt-5 max-w-md text-base leading-relaxed text-muted">
              Prefer chat? Reach out on WhatsApp. Prefer async? Send a short note
              about your business and what you need built.
            </p>
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Message on WhatsApp"
              className="mt-9 inline-flex items-center justify-center rounded-md bg-accent px-6 py-3.5 text-sm font-semibold tracking-tight text-navy-deep transition duration-300 hover:brightness-110"
              style={{ boxShadow: '0 0 24px -6px rgba(93, 169, 255, 0.55)' }}
            >
              Message on WhatsApp
            </a>
          </div>

          <div className="reveal-item">
          <WindowFrame title="contact.submit" bodyClassName="p-4 sm:p-5">
            <form className="relative space-y-4" onSubmit={onSubmit} noValidate>
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  left: '-10000px',
                  top: 'auto',
                  width: '1px',
                  height: '1px',
                  overflow: 'hidden',
                }}
              >
                <label htmlFor="website">website</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={onChange}
                />
              </div>

              <div>
                <label
                  htmlFor="name"
                  className="mb-1.5 block text-[11px] tracking-wide text-muted"
                >
                  <span className="text-accent">$</span> name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  maxLength={LIMITS.name}
                  value={form.name}
                  onChange={onChange}
                  required
                  className="w-full rounded-md border border-hairline bg-card-2 px-3 py-2.5 text-sm text-white placeholder:text-muted/55 transition focus:border-accent"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label
                  htmlFor="business"
                  className="mb-1.5 block text-[11px] tracking-wide text-muted"
                >
                  <span className="text-accent">$</span> business
                </label>
                <input
                  id="business"
                  name="business"
                  type="text"
                  autoComplete="organization"
                  maxLength={LIMITS.business}
                  value={form.business}
                  onChange={onChange}
                  className="w-full rounded-md border border-hairline bg-card-2 px-3 py-2.5 text-sm text-white placeholder:text-muted/55 transition focus:border-accent"
                  placeholder="Company or project"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-[11px] tracking-wide text-muted"
                >
                  <span className="text-accent">$</span> email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={LIMITS.email}
                  value={form.email}
                  onChange={onChange}
                  required
                  className="w-full rounded-md border border-hairline bg-card-2 px-3 py-2.5 text-sm text-white placeholder:text-muted/55 transition focus:border-accent"
                  placeholder="Your email"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-1.5 block text-[11px] tracking-wide text-muted"
                >
                  <span className="text-accent">$</span> message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  maxLength={LIMITS.message}
                  value={form.message}
                  onChange={onChange}
                  required
                  className="font-body w-full resize-y rounded-md border border-hairline bg-card-2 px-3 py-2.5 text-sm text-white placeholder:text-muted/55 transition focus:border-accent"
                  placeholder="What do you need built?"
                />
              </div>

              <button
                type="submit"
                disabled={submitDisabled}
                className="inline-flex w-full items-center justify-center rounded-md border border-hairline bg-navy px-4 py-3 text-sm font-medium tracking-tight text-white transition duration-300 hover:border-accent/60 hover:text-accent disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === 'loading' ? './sending…' : './send_message'}
              </button>

              {status === 'success' ? (
                <p className="text-xs text-terminal-green" role="status">
                  ✓ Message received — I&apos;ll get back to you soon.
                </p>
              ) : null}

              {status === 'error' ? (
                <p className="text-xs text-red" role="alert">
                  ✕ {errorMessage}
                </p>
              ) : null}
            </form>
          </WindowFrame>
          </div>
        </div>
      </div>
    </section>
  )
}
