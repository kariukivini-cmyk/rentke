import { notFound } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { connection } from 'next/server'
export const instant = false
export default async function ListingPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  await connection()
  const { id } = await params
  const supabase = await createClient()

  const { data: listing, error } = await supabase
    .from('listings')
    .select('*')
    .eq('id', id)
    .eq('is_published', true)
    .eq('status', 'vacant')
    .single()

  if (error || !listing) notFound()

  const { data: phone } = await supabase.rpc('get_landlord_phone', {
    p_listing_id: id,
  })

  return (
    <main className="mx-auto max-w-3xl p-6">
      <Link href="/" className="text-sm text-gray-400 hover:underline">
        ← Back to all houses
      </Link>

      <h1 className="mt-4 text-2xl font-bold">{listing.title}</h1>
      <p className="text-gray-500">
        {listing.town ? `${listing.town}, ` : ''}
        {listing.county}
      </p>

      <p className="my-3 text-xl font-bold">
        KES {listing.rent_kes.toLocaleString()}/month
      </p>
      <p className="text-sm text-gray-500">
        Deposit: KES {listing.deposit_kes.toLocaleString()}
      </p>
      <p className="mt-1 text-sm text-gray-500">
        {listing.bedrooms} bed · {listing.bathrooms} bath
      </p>

      <p className="mt-6 whitespace-pre-line text-gray-200">
        {listing.description || 'No description provided.'}
      </p>

      {phone ? (
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={`tel:${phone}`}
            className="rounded bg-black px-5 py-2.5 text-white"
          >
            Call {phone}
          </a>
          <a
            href={`https://wa.me/254${phone.replace(/^0/, '')}`}
            target="_blank"
            rel="noreferrer"
            className="rounded border px-5 py-2.5"
          >
            WhatsApp Landlord
          </a>
        </div>
      ) : (
        <p className="mt-6 text-sm text-gray-500">
          Contact number unavailable.
        </p>
      )}
    </main>
  )
}