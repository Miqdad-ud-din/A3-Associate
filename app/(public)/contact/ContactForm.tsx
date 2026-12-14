'use client'

import { useRef, useState } from 'react'

type Status = 'idle' | 'submitting' | 'success' | 'error'
type FieldErrors = Partial<
  Record<'name' | 'email' | 'company' | 'phone' | 'message' | 'consent', string>
>

const inputBase =
  'w-full h-12 px-4 rounded bg-surface border text-body-md text-on-surface ' +
  'transition-all focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10'

function inputClass(hasError: boolean) {
  return `${inputBase} ${hasError ? 'border-error' : 'border-outline-variant'}`
}

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null)
  const [status, setStatus] = useState<Status>('idle')
  const [formError, setFormError] = useState('')
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
  const [consent, setConsent] = useState(false)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFormError('')
    setFieldErrors({})

    // Consent is a required client-side gate (it's not persisted, so it isn't
    // sent to /api/contact). Block the submit until the box is checked.
    if (!consent) {
      setStatus('error')
      setFieldErrors({ consent: 'Please confirm you agree before sending.' })
      return
    }

    setStatus('submitting')

    const form = event.currentTarget
    const data = new FormData(form)
    const payload = {
      name: data.get('name'),
      email: data.get('email'),
      company: data.get('company'),
      phone: data.get('phone'),
      message: data.get('message'),
      website: data.get('website'), // honeypot
    }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const json = await res.json().catch(() => ({}))

      if (!res.ok || !json.success) {
        setStatus('error')
        // API returns { success: false, errors: [{ field?, message }] }. Split
        // field-specific errors (rendered inline) from form-level ones.
        const list: Array<{ field?: string; message?: string }> = Array.isArray(
          json.errors,
        )
          ? json.errors
          : []
        const fe: FieldErrors = {}
        let formMsg = ''
        for (const e of list) {
          if (e?.field && e.message) fe[e.field as keyof FieldErrors] = e.message
          else if (e?.message) formMsg = e.message
        }
        setFieldErrors(fe)
        setFormError(
          formMsg ||
            (Object.keys(fe).length > 0
              ? 'Please correct the highlighted fields.'
              : 'Something went wrong. Please try again.'),
        )
        return
      }

      setStatus('success')
      form.reset()
      setConsent(false)
    } catch {
      setStatus('error')
      setFormError(
        'Could not reach the server. Check your connection and try again.',
      )
    }
  }

  if (status === 'success') {
    return (
      <div
        role="status"
        className="flex flex-col items-start gap-4 rounded bg-primary-container/10 border border-primary-container/30 p-8"
      >
        <span className="material-symbols-outlined text-primary text-5xl">
          check_circle
        </span>
        <div>
          <h3 className="font-montserrat text-headline-md text-on-surface mb-1">
            Message sent
          </h3>
          <p className="text-body-md text-on-surface-variant">
            Thanks for reaching out — we usually respond within one business
            day.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="text-label-md text-primary hover:underline"
        >
          Send another message
        </button>
      </div>
    )
  }

  const submitting = status === 'submitting'

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="space-y-6" noValidate>
      {/* Honeypot — hidden from humans, catches bots. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Field
          id="name"
          label="Full Name"
          required
          error={fieldErrors.name}
          inputProps={{ type: 'text', placeholder: 'John Doe', autoComplete: 'name' }}
        />
        <Field
          id="email"
          label="Email Address"
          required
          error={fieldErrors.email}
          inputProps={{
            type: 'email',
            placeholder: 'john@company.com',
            autoComplete: 'email',
          }}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Field
          id="company"
          label="Company Name"
          error={fieldErrors.company}
          inputProps={{
            type: 'text',
            placeholder: 'Your company',
            autoComplete: 'organization',
          }}
        />
        <Field
          id="phone"
          label="Phone Number"
          error={fieldErrors.phone}
          inputProps={{
            type: 'tel',
            placeholder: '+92 XXX XXXXXXX',
            autoComplete: 'tel',
          }}
        />
      </div>

      <div className="space-y-2">
        <label
          htmlFor="message"
          className="block font-open-sans text-label-md text-on-surface-variant"
        >
          Your Message <span className="text-error">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          aria-invalid={!!fieldErrors.message}
          aria-describedby={fieldErrors.message ? 'message-error' : undefined}
          placeholder="How can we assist your business today?"
          className={`w-full p-4 rounded bg-surface border text-body-md text-on-surface resize-none transition-all focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 ${
            fieldErrors.message ? 'border-error' : 'border-outline-variant'
          }`}
        />
        {fieldErrors.message && (
          <p id="message-error" className="text-caption text-error">
            {fieldErrors.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <label htmlFor="consent" className="flex cursor-pointer items-start gap-3">
          <input
            id="consent"
            name="consent"
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            aria-invalid={!!fieldErrors.consent}
            aria-describedby={fieldErrors.consent ? 'consent-error' : undefined}
            className="mt-0.5 h-5 w-5 shrink-0 rounded border-outline-variant text-primary focus:ring-2 focus:ring-primary/20"
          />
          <span className="font-open-sans text-body-md text-on-surface-variant">
            I consent to A3 Associates using the details above to respond to my
            inquiry. <span className="text-error">*</span>
          </span>
        </label>
        {fieldErrors.consent && (
          <p id="consent-error" className="text-caption text-error">
            {fieldErrors.consent}
          </p>
        )}
      </div>

      {formError && status === 'error' && (
        <p role="alert" className="text-body-md text-error">
          {formError}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full md:w-auto min-h-12 px-10 py-3 bg-tertiary-container text-on-tertiary font-open-sans text-label-md rounded shadow-lg hover:brightness-110 active:scale-95 transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {submitting ? (
          <>
            <span className="material-symbols-outlined animate-spin text-lg">
              progress_activity
            </span>
            <span>Sending…</span>
          </>
        ) : (
          <>
            <span>Submit Inquiry</span>
            <span className="material-symbols-outlined text-lg">send</span>
          </>
        )}
      </button>
    </form>
  )
}

function Field({
  id,
  label,
  required = false,
  error,
  inputProps,
}: {
  id: string
  label: string
  required?: boolean
  error?: string
  inputProps: React.InputHTMLAttributes<HTMLInputElement>
}) {
  return (
    <div className="space-y-2">
      <label
        htmlFor={id}
        className="block font-open-sans text-label-md text-on-surface-variant"
      >
        {label} {required && <span className="text-error">*</span>}
      </label>
      <input
        id={id}
        name={id}
        required={required}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={inputClass(!!error)}
        {...inputProps}
      />
      {error && (
        <p id={`${id}-error`} className="text-caption text-error">
          {error}
        </p>
      )}
    </div>
  )
}
