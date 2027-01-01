'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

export default function LogoutPage() {
  const supabase = createClient()
  const router = useRouter()

  useEffect(() => {
    async function doLogout() {
      await supabase.auth.signOut()
      router.push('/')
      router.refresh()
    }
    doLogout()
  }, [router, supabase])

  return (
    <main className="mx-auto max-w-md p-6 text-center">
      <p className="text-gray-400">Logging out…</p>
    </main>
  )
}