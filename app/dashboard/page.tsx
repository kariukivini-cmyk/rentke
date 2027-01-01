import { redirect } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { connection } from 'next/server'
import ListingActions from './ListingActions'
export const instant = false
export default async function DashboardPage() {
  await connection()
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name, phone, role')
    .eq('id', user.id)
    .single()

  const { data: listings } = await supabase
    .from('listings')
    .select('id, title, county, town, rent_kes, status, is_published')
    .eq('landlord_id', user.id)
    .order('created_at', { ascending: false })

  return (
    <main className="mx-auto max-w-4xl p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">
            Welcome, {profile?.full_name || user.email}
          </h1>
          <p className="text-sm text-gray-400">
            Role: {profile?.role || 'landlord'} · Phone: {profile?.phone || 'not set'}
          </p>
        </div>
        <Link
          href="/dashboard/new"
          className="rounded bg-white px-4 py-2 text-sm font-semibold text-black"
        >
          + Post a house
        </Link>
      </div>

      <h2 className="mt-8 text-lg font-semibold">My Listings</h2>

      {(!listings || listings.length === 0) && (
        <p className="mt-2 text-sm text-gray-500">
          You haven&apos;t posted any houses yet.
        </p>
      )}

      <div className="mt-4 space-y-3">
        {listings?.map((l) => (
          <div
            key={l.id}
            className="flex flex-wrap items-center justify-between gap-4 rounded border border-gray-800 p-4"
          >
            <div>
              <div className="font-semibold">{l.title}</div>
              <div className="text-sm text-gray-400">
                {l.town ? `${l.town}, ` : ''}
                {l.county} · KES {l.rent_kes.toLocaleString()}/mo
              </div>
              <span className="mt-1 inline-block rounded bg-gray-800 px-2 py-0.5 text-xs text-gray-300">
                {l.status} {l.is_published ? '· live' : '· hidden'}
              </span>
            </div>

            <ListingActions listingId={l.id} status={l.status} />
          </div>
        ))}
      </div>
    </main>
  )
}