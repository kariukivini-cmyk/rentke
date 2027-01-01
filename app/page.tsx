import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
export const instant = false
export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ county?: string; max?: string }>
}) {
  const { county, max } = await searchParams
  const supabase = await createClient()

  let q = supabase
    .from('listings')
    .select('id,title,county,town,rent_kes,bedrooms,bathrooms')
    .eq('is_published', true)
    .eq('status', 'vacant')
    .order('created_at', { ascending: false })
    .limit(24)

  if (county) q = q.eq('county', county)
  if (max) q = q.lte('rent_kes', Number(max))

  const { data: listings, error } = await q

  return (
    <main className="mx-auto max-w-6xl p-6">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Vacant houses in Kenya</h1>
        <Link
          href="/login"
          className="rounded bg-black px-4 py-2 text-sm text-white"
        >
          Post a house
        </Link>
      </div>

      <form className="mb-6 flex flex-wrap gap-2">
        <input
          name="county"
          defaultValue={county}
          placeholder="County (e.g. Nairobi)"
          className="rounded border p-2 text-sm"
        />
        <input
          name="max"
          type="number"
          defaultValue={max}
          placeholder="Max rent (KES)"
          className="rounded border p-2 text-sm"
        />
        <button className="rounded bg-black px-4 py-2 text-sm text-white">
          Search
        </button>
      </form>

      {error && (
        <p className="text-red-600">Database error: {error.message}</p>
      )}

      {(!listings || listings.length === 0) && (
        <p className="text-gray-500">
          No vacant houses posted yet. Be the first landlord to post one!
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {listings?.map((l) => (
          <Link
            key={l.id}
            href={`/listings/${l.id}`}
            className="rounded border p-4 hover:shadow"
          >
            <div className="font-semibold">{l.title}</div>
            <div className="text-sm text-gray-600">
              {l.town ? `${l.town}, ` : ''}
              {l.county}
            </div>
            <div className="mt-2 font-bold">
              KES {l.rent_kes.toLocaleString()}/mo
            </div>
            <div className="mt-1 text-xs text-gray-500">
              {l.bedrooms} bed · {l.bathrooms} bath
            </div>
          </Link>
        ))}
      </div>
    </main>
  )
}