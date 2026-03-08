'use client'

import Link from 'next/link'
import { createClient } from '@/lib/supabase-client'
import { Button } from '@/components/ui/button'
import { useEffect, useState } from 'react'
import SignOutButton from './sign-out-button'

export function Navbar() {
  const supabase = createClient()
  const [user, setUser] = useState<any>(null)
  const [userType, setUserType] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)

      if (user) {
        const { data } = await supabase
          .from('user_profiles')
          .select('user_type')
          .eq('id', user.id)
          .single()

        if (data) setUserType(data.user_type)
      }
      setLoading(false)
    }

    getUser()
  }, [supabase])

  const getDashboardLink = () => {
    switch (userType) {
      case 'patient':
        return '/dashboard'
      case 'doctor':
        return '/doctor'
      case 'admin':
        return '/admin'
      default:
        return '/dashboard'
    }
  }

  return (
    <nav className="bg-white shadow-md border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-2">
            <svg className="w-8 h-8 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
            </svg>
            <span className="text-xl font-bold text-slate-900">HealthAccess</span>
          </Link>

          <div className="flex items-center gap-6">
            {!loading && user ? (
              <>
                <Link href={getDashboardLink()} className="text-slate-600 hover:text-slate-900 transition">
                  Dashboard
                </Link>
                {userType === 'patient' && (
                  <Link href="/patient/health-profile" className="text-slate-600 hover:text-slate-900 transition">
                    Health Profile
                  </Link>
                )}
                {userType === 'doctor' && (
                  <Link href="/doctor/access" className="text-slate-600 hover:text-slate-900 transition">
                    Emergency Access
                  </Link>
                )}
                <div className="flex items-center gap-3 pl-6 border-l border-slate-200">
                  <span className="text-sm text-slate-600">{user.email}</span>
                  <SignOutButton />
                </div>
              </>
            ) : !loading ? (
              <>
                <Link href="/auth/login">
                  <Button variant="outline">Sign In</Button>
                </Link>
                <Link href="/auth/signup">
                  <Button>Get Started</Button>
                </Link>
              </>
            ) : null}
          </div>
        </div>
      </div>
    </nav>
  )
}
