'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'

export default function SignOutButton() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const handleSignOut = async () => {
    setLoading(true)
    try {
      const supabase = createClient()
      const { error } = await supabase.auth.signOut()

      if (error) throw error

      toast.success('Signed out successfully')
      router.push('/')
      router.refresh()
    } catch (error: any) {
      console.error('[v0] Sign out error:', error)
      toast.error('Failed to sign out')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Button
      onClick={handleSignOut}
      disabled={loading}
      variant="outline"
      size="sm"
      className="text-slate-600 border-slate-300 hover:bg-slate-50"
    >
      {loading ? 'Signing out...' : 'Sign Out'}
    </Button>
  )
}
