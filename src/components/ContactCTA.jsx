import { useState } from 'react'
import { siteConfig } from '../data/projects.js'
import { isSupabaseConfigured, supabase } from '../lib/supabase.js'
import WindowFrame from './WindowFrame.jsx'

const initialForm = {
  name: '',
  business: '',
  message: '',
}

export default function ContactCTA() {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const onChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    setErrorMessage('')

    if (!form.name.trim() || !form.message.trim()) {
      setStatus('error')
      setErrorMessage('Name and message are required.')
      return
    }

    if (!isSupabaseConfigured || !supabase) {
      setStatus('error')
      setErrorMessage('Contact form is not configured. Check your .env values.')
      return
    }

    setStatus('loading')

    const { error } = await supabase.from('contact_submissions').insert({
      name: form.name.trim(),
      business: form.business.trim() || null,
      message: form.message.trim(),
    })

    if (error) {
      setStatus('error')
      setErrorMessage(error.message || 'Something went wrong. Try WhatsApp instead.')
      return
    }

    setForm(initialForm)
    setStatus('success')
  }

  return (
    <section id="contact" className="scroll-mt-20 px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-start">
          <div>
            <p className="mb-2 font-mono text-xs tracking-widest text-violet uppercase">
              Contact
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Let&apos;s build something that{' '}
              <span className="text-accent">works</span>.
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
              Prefer chat? Reach out on WhatsApp. Prefer async? Send a short note
              about your business and what you need built.
            </p>
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center justify-center rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-navy transition hover:brightness-110"
            >
              Message on WhatsApp
            </a>
          </div>

          <WindowFrame title="contact.submit" bodyClassName="p-4 sm:p-5">
            <form className="space-y-4" onSubmit={onSubmit} noValidate>
              <div>
                <label
                  htmlFor="name"
                  className="mb-1.5 block font-mono text-[11px] text-muted"
                >
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={onChange}
                  required
                  className="w-full rounded-lg border border-hairline bg-card-2 px-3 py-2.5 text-sm text-white placeholder:text-muted/60 focus:border-accent"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label
                  htmlFor="business"
                  className="mb-1.5 block font-mono text-[11px] text-muted"
                >
                  Business
                </label>
                <input
                  id="business"
                  name="business"
                  type="text"
                  autoComplete="organization"
                  value={form.business}
                  onChange={onChange}
                  className="w-full rounded-lg border border-hairline bg-card-2 px-3 py-2.5 text-sm text-white placeholder:text-muted/60 focus:border-accent"
                  placeholder="Company or project"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-1.5 block font-mono text-[11px] text-muted"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={onChange}
                  required
                  className="w-full resize-y rounded-lg border border-hairline bg-card-2 px-3 py-2.5 text-sm text-white placeholder:text-muted/60 focus:border-accent"
                  placeholder="What do you need built?"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'loading'}
                className="inline-flex w-full items-center justify-center rounded-lg border border-hairline bg-card-2 px-4 py-2.5 text-sm font-medium text-white transition hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === 'loading' ? 'Sending…' : 'Send message'}
              </button>

              {status === 'success' ? (
                <p className="font-mono text-xs text-green" role="status">
                  Message sent. I&apos;ll get back to you soon.
                </p>
              ) : null}

              {status === 'error' ? (
                <p className="font-mono text-xs text-red" role="alert">
                  {errorMessage}
                </p>
              ) : null}
            </form>
          </WindowFrame>
        </div>
      </div>
    </section>
  )
}
