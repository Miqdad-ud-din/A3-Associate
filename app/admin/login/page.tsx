'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { signIn } from 'next-auth/react'

// Scaffold login form. Styling/branding comes in a later build step.
export default function AdminLogin() {
  const router = useRouter()
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setSubmitting(true)

    const form = new FormData(event.currentTarget)
    const res = await signIn('credentials', {
      email: form.get('email'),
      password: form.get('password'),
      redirect: false,
    })

    setSubmitting(false)
    if (res?.error) {
      setError('Invalid email or password.')
      return
    }
    router.push('/admin')
    router.refresh()
  }

  return (
    <main className="mx-auto max-w-sm p-8">
      <h1 className="text-headline-md mb-6">Admin Login</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <label className="flex flex-col gap-1">
          <span className="text-label-md">Email</span>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            className="rounded border border-outline-variant px-3 py-2"
          />
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-label-md">Password</span>
          <input
            name="password"
            type="password"
            required
            autoComplete="current-password"
            className="rounded border border-outline-variant px-3 py-2"
          />
        </label>
        {error && <p className="text-error text-label-md">{error}</p>}
        <button
          type="submit"
          disabled={submitting}
          className="rounded bg-tertiary-container px-4 py-3 text-on-tertiary disabled:opacity-60"
        >
          {submitting ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
    </main>
  )
}
