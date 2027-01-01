'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'

export default function LoginPage() {
  const supabase = createClient()
  const router = useRouter()
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setBusy(true)
    setError('')

    const form = new FormData(e.currentTarget)
    const email = String(form.get('email'))
    const password = String(form.get('password'))

    const { error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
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
      <h1 className="text-2xl font-bold">Log In</h1>
      <p className="mt-1 text-sm text-gray-400">
        Sign in to manage your vacant house listings.
      </p>

      <form onSubmit={handleLogin} className="mt-6 space-y-3">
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
          placeholder="Password"
          className="w-full rounded border border-gray-700 bg-black p-2.5 text-white"
        />

        {error && <p className="text-sm text-red-500">{error}</p>}

        <button
          type="submit"
          disabled={busy}
          className="w-full rounded bg-white px-4 py-2.5 font-semibold text-black disabled:opacity-50"
        >
          {busy ? 'Logging in…' : 'Log In'}
        </button>
      </form>

      <p className="mt-4 text-sm text-gray-400">
        Don&apos;t have an account?{' '}
        <Link href="/signup" className="underline text-white">
          Sign up
        </Link>
      </p>
    </main>
  )
}