import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'

export default async function Navbar() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  return (
    <header className="border-b border-gray-800 bg-black">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-lg font-bold text-white">
          RentKE
        </Link>

        <div className="flex items-center gap-4 text-sm">
          <Link href="/" className="text-gray-300 hover:text-white">
            Browse
          </Link>

          {user ? (
            <>
              <Link
                href="/dashboard"
                className="text-gray-300 hover:text-white"
              >
                Dashboard
              </Link>
              <Link
                href="/logout"
                className="rounded border border-gray-700 px-3 py-1.5 text-gray-300 hover:bg-gray-900"
              >
                Log out
              </Link>
            </>
          ) : (
            <>
              <Link href="/login" className="text-gray-300 hover:text-white">
                Log in
              </Link>
              <Link
                href="/signup"
                className="rounded bg-white px-3 py-1.5 font-semibold text-black"
              >
                Post a house
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  )
}