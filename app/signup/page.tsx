'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'

export default function SignupPage() {
  const supabase = createClient()
  const router = useRouter()
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function handleSignup(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setBusy(true)
    setError('')

    const form = new FormData(e.currentTarget)
    const email = String(form.get('email'))
    const password = String(form.get('password'))
    const full_name = String(form.get('full_name'))
    const phone = String(form.get('phone'))

    const { error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name, phone, role: 'landlord' },
      },
    })

    setBusy(false)

    if (authError) {
      setError(authError.message)
      return
    }

    router.push('/dashboard')
    router.refresh()
  }

  return (
    <main className="mx-auto max-w-md p-6">
      <h1 className="text-2xl font-bold">Create a Landlord Account</h1>
      <p className="mt-1 text-sm text-gray-400">
        Post your vacant houses and get calls from renters directly.
      </p>

      <form onSubmit={handleSignup} className="mt-6 space-y-3">
        <input
          name="full_name"
          required
          placeholder="Full name"
          className="w-full rounded border border-gray-700 bg-black p-2.5 text-white"
        />
        <input
          name="phone"
          required
          placeholder="Phone (e.g. 0712345678)"
          className="w-full rounded border border-gray-700 bg-black p-2.5 text-white"
        />
        <input
          name="email"
          type="email"
          required
          placeholder="Email address"
          className="w-full rounded border border-gray-700 bg-black p-2.5 text-white"
        />
        <input
          name="password"
          type="password"
          required
          minLength={6}
          placeholder="Password (min 6 characters)"
          className="w-full rounded border border-gray-700 bg-black p-2.5 text-white"
        />

        {error && <p className="text-sm text-red-500">{error}</p>}

        <button
          type="submit"
          disabled={busy}
          className="w-full rounded bg-white px-4 py-2.5 font-semibold text-black disabled:opacity-50"
        >
          {busy ? 'Creating account…' : 'Sign Up'}
        </button>
      </form>

      <p className="mt-4 text-sm text-gray-400">
        Already have an account?{' '}
        <Link href="/login" className="underline text-white">
          Log in
        </Link>
      </p>
    </main>
  )
}
