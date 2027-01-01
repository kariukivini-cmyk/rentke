'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'

export default function NewListingPage() {
  const supabase = createClient()
  const router = useRouter()
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setBusy(true)
    setError('')

    const form = new FormData(e.currentTarget)

    // Get currently logged-in user
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      setError('You must be logged in.')
      setBusy(false)
      return
    }

    const { error: insertError } = await supabase.from('listings').insert({
      landlord_id: user.id,
      title: String(form.get('title')),
      description: String(form.get('description')),
      county: String(form.get('county')),
      town: String(form.get('town')),
      rent_kes: Number(form.get('rent_kes')),
      deposit_kes: Number(form.get('deposit_kes') || 0),
      bedrooms: Number(form.get('bedrooms') || 0),
      bathrooms: Number(form.get('bathrooms') || 0),
      status: 'vacant',
      is_published: true,
    })

    setBusy(false)

    if (insertError) {
      setError(insertError.message)
      return
    }

    router.push('/dashboard')
    router.refresh()
  }

  return (
    <main className="mx-auto max-w-xl p-6">
      <Link href="/dashboard" className="text-sm text-gray-400 hover:underline">
        ← Back to dashboard
      </Link>

      <h1 className="mt-4 text-2xl font-bold">Post a Vacant House</h1>
      <p className="mt-1 text-sm text-gray-400">
        Fill in the details below. Your listing will go live immediately.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label className="block text-sm text-gray-300">Title</label>
          <input
            name="title"
            required
            placeholder="e.g. 2BR in Kilimani"
            className="mt-1 w-full rounded border border-gray-700 bg-black p-2.5 text-white"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-300">Description</label>
          <textarea
            name="description"
            rows={4}
            placeholder="Describe the house, amenities, water, parking, etc."
            className="mt-1 w-full rounded border border-gray-700 bg-black p-2.5 text-white"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-300">County</label>
            <input
              name="county"
              required
              placeholder="e.g. Nairobi"
              className="mt-1 w-full rounded border border-gray-700 bg-black p-2.5 text-white"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-300">Town / Area</label>
            <input
              name="town"
              placeholder="e.g. Kilimani"
              className="mt-1 w-full rounded border border-gray-700 bg-black p-2.5 text-white"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-300">Rent (KES / month)</label>
            <input
              name="rent_kes"
              type="number"
              required
              placeholder="45000"
              className="mt-1 w-full rounded border border-gray-700 bg-black p-2.5 text-white"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-300">Deposit (KES)</label>
            <input
              name="deposit_kes"
              type="number"
              placeholder="45000"
              className="mt-1 w-full rounded border border-gray-700 bg-black p-2.5 text-white"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-300">Bedrooms</label>
            <input
              name="bedrooms"
              type="number"
              placeholder="2"
              className="mt-1 w-full rounded border border-gray-700 bg-black p-2.5 text-white"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-300">Bathrooms</label>
            <input
              name="bathrooms"
              type="number"
              placeholder="2"
              className="mt-1 w-full rounded border border-gray-700 bg-black p-2.5 text-white"
            />
          </div>
        </div>

        {error && <p className="text-sm text-red-500">{error}</p>}

        <button
          type="submit"
          disabled={busy}
          className="w-full rounded bg-white px-4 py-2.5 font-semibold text-black disabled:opacity-50"
        >
          {busy ? 'Publishing…' : 'Publish Listing'}
        </button>
      </form>
    </main>
  )
}