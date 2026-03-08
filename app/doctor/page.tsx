'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase-client'
import { Button } from '@/components/ui/button'
import { Navbar } from '@/components/navbar'

export default function DoctorDashboardPage() {
  const [user, setUser] = useState<any>(null)
  const [profile, setProfile] = useState<any>(null)
  const [recentAccess, setRecentAccess] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push('/auth/login')
        return
      }

      // Check if user is a doctor
      const { data: profileData } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('id', user.id)
        .single()

      if (!profileData || profileData.user_type !== 'doctor') {
        router.push('/dashboard')
        return
      }

      setUser(user)
      setProfile(profileData)

      setLoading(false)
    }

    getUser()
  }, [supabase, router])

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <p className="text-slate-600">Loading doctor dashboard...</p>
      </div>
    )
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900">Doctor Dashboard</h1>
            <p className="text-slate-600 mt-2">Access patient emergency profiles using QR codes</p>
          </div>

          {/* Quick Access Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {/* QR Scanner */}
            <Link href="/doctor/scan-qr">
              <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-l-blue-500 cursor-pointer hover:shadow-lg transition">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-lg font-semibold text-slate-900">Scan QR Code</h2>
                    <p className="text-slate-600 text-sm mt-1">Quick patient access</p>
                  </div>
                  <svg className="w-8 h-8 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M3 11h8V3H3v8zm0 8h8v-8H3v8zm10 0h8V11h-8v8zm0-18v8h8V3h-8z" />
                  </svg>
                </div>
                <p className="text-sm text-blue-600 font-medium">Tap camera icon →</p>
              </div>
            </Link>

            {/* Manual Access Code */}
            <Link href="/doctor/access-by-code">
              <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-l-green-500 cursor-pointer hover:shadow-lg transition">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-lg font-semibold text-slate-900">Access Code</h2>
                    <p className="text-slate-600 text-sm mt-1">Enter patient code</p>
                  </div>
                  <svg className="w-8 h-8 text-green-500" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M11 8c3.9 0 7-3.1 7-7s-3.1-7-7-7-7 3.1-7 7 3.1 7 7 7zm0-12c2.8 0 5 2.2 5 5s-2.2 5-5 5-5-2.2-5-5 2.2-5 5-5zm0 12c-3.9 0-8 1.9-8 4v4h16v-4c0-2.1-4.1-4-8-4zm0 2c3.1 0 6.2 1.2 6.2 2.5V20H4.8v-3.5c0-1.3 3.1-2.5 6.2-2.5z" />
                  </svg>
                </div>
                <p className="text-sm text-green-600 font-medium">Use access token →</p>
              </div>
            </Link>

            {/* Help & Instructions */}
            <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-l-purple-500">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-lg font-semibold text-slate-900">How it Works</h2>
                  <p className="text-slate-600 text-sm mt-1">Quick guide</p>
                </div>
                <svg className="w-8 h-8 text-purple-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
                </svg>
              </div>
              <div className="text-sm text-slate-600 space-y-1">
                <p>1. Scan QR or enter code</p>
                <p>2. View patient profile</p>
                <p>3. Provide emergency care</p>
              </div>
            </div>
          </div>

          {/* Instructions */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 className="font-semibold text-slate-900 mb-3">Doctor Access Information</h3>
            <ul className="text-sm text-slate-600 space-y-2 list-disc list-inside">
              <li>Use the QR scanner to quickly access patient emergency profiles</li>
              <li>Alternatively, enter the patient's health access code manually</li>
              <li>All patient data is encrypted and access is logged</li>
              <li>You will see critical health information: blood type, allergies, medications, and emergency contacts</li>
              <li>Only use this information for legitimate emergency medical care</li>
            </ul>
          </div>
        </div>
      </main>
    </>
  )
}
