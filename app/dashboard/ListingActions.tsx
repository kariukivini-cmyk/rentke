'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

export default function ListingActions({
  listingId,
  status,
}: {
  listingId: string
  status: string
}) {
  const supabase = createClient()
  const router = useRouter()
  const [busy, setBusy] = useState(false)

  async function toggleStatus() {
    setBusy(true)
    const newStatus = status === 'vacant' ? 'rented' : 'vacant'

    const { error } = await supabase
      .from('listings')
      .update({ status: newStatus })
      .eq('id', listingId)

    setBusy(false)

    if (error) {
      alert(error.message)
      return
    }

    router.refresh()
  }

  async function deleteListing() {
    if (!confirm('Delete this listing permanently?')) return

    setBusy(true)
    const { error } = await supabase
      .from('listings')
      .delete()
      .eq('id', listingId)

    setBusy(false)

    if (error) {
      alert(error.message)
      return
    }

    router.refresh()
  }

  return (
    <div className="flex gap-2">
      <button
        onClick={toggleStatus}
        disabled={busy}
        className="rounded border border-gray-700 px-3 py-1 text-xs hover:bg-gray-800 disabled:opacity-50"
      >
        {status === 'vacant' ? 'Mark as Rented' : 'Mark as Vacant'}
      </button>

      <button
        onClick={deleteListing}
        disabled={busy}
        className="rounded border border-red-900 px-3 py-1 text-xs text-red-400 hover:bg-red-950 disabled:opacity-50"
      >
        Delete
      </button>
    </div>
  )
}
