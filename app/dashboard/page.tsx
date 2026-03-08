'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase-client'
import { Button } from '@/components/ui/button'
import { Navbar } from '@/components/navbar'

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null)
  const [profile, setProfile] = useState<any>(null)
  const [healthProfile, setHealthProfile] = useState<any>(null)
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
      setUser(user)

      // Get user profile
      const { data: profileData } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('id', user.id)
        .single()

      if (profileData) {
        setProfile(profileData)

        // Get health profile if patient
        if (profileData.user_type === 'patient') {
          const { data: healthData } = await supabase
            .from('patient_profiles')
            .select('*')
            .eq('user_id', user.id)
            .single()

          setHealthProfile(healthData)
        }
      }

      setLoading(false)
    }

    getUser()
  }, [supabase, router])

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-full mb-4 animate-spin">
            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <p className="text-slate-600">Loading your dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900">Welcome back, {profile?.full_name}!</h1>
            <p className="text-slate-600 mt-2">Manage your health profile and emergency information</p>
          </div>

          {profile?.user_type === 'patient' && (
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {/* Health Profile Card */}
              <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-l-blue-500">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-xl font-semibold text-slate-900">Health Profile</h2>
                    <p className="text-slate-600 text-sm mt-1">
                      {healthProfile ? 'Your health information is set up' : 'Set up your health profile'}
                    </p>
                  </div>
                  <svg className="w-8 h-8 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14zm-5.04-6.71l-2.75 3.54-2.36-2.36-1.41 1.41L10.5 17l4.96-6.29z" />
                  </svg>
                </div>
                {healthProfile ? (
                  <div className="space-y-2 mb-4">
                    <p className="text-sm text-slate-600">
                      <span className="font-medium">Blood Type:</span> {healthProfile.blood_type}
                    </p>
                    <p className="text-sm text-slate-600">
                      <span className="font-medium">Allergies:</span> {healthProfile.allergies || 'None recorded'}
                    </p>
                    <p className="text-sm text-slate-600">
                      <span className="font-medium">Emergency Contact:</span> {healthProfile.emergency_contact_name}
                    </p>
                  </div>
                ) : null}
                <Link href="/patient/health-profile">
                  <Button variant="outline" className="w-full">
                    {healthProfile ? 'Update Profile' : 'Create Profile'}
                  </Button>
                </Link>
              </div>

              {/* QR Code Card */}
              <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-l-green-500">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-xl font-semibold text-slate-900">Emergency QR Code</h2>
                    <p className="text-slate-600 text-sm mt-1">Share with emergency responders</p>
                  </div>
                  <svg className="w-8 h-8 text-green-500" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M3 11h8V3H3v8zm0 8h8v-8H3v8zm10 0h8V11h-8v8zm0-18v8h8V3h-8z" />
                  </svg>
                </div>
                {healthProfile ? (
                  <p className="text-sm text-slate-600 mb-4">Your QR code is ready to share</p>
                ) : (
                  <p className="text-sm text-slate-600 mb-4">Create a health profile first</p>
                )}
                <Link href="/patient/qr-code">
                  <Button className="w-full bg-green-600 hover:bg-green-700">
                    View & Download QR Code
                  </Button>
                </Link>
              </div>
            </div>
          )}

          {/* Quick Actions */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-slate-900 mb-6">Quick Actions</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {profile?.user_type === 'patient' && (
                <>
                  <Link href="/patient/health-profile">
                    <div className="p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition cursor-pointer text-center">
                      <div className="text-2xl mb-2">❤️</div>
                      <p className="text-sm font-medium text-slate-900">Health Info</p>
                    </div>
                  </Link>
                  <Link href="/patient/qr-code">
                    <div className="p-4 bg-green-50 rounded-lg hover:bg-green-100 transition cursor-pointer text-center">
                      <div className="text-2xl mb-2">📱</div>
                      <p className="text-sm font-medium text-slate-900">QR Code</p>
                    </div>
                  </Link>
                </>
              )}
              <Link href="/patient/access-logs">
                <div className="p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition cursor-pointer text-center">
                  <div className="text-2xl mb-2">📋</div>
                  <p className="text-sm font-medium text-slate-900">Access Logs</p>
                </div>
              </Link>
              <div className="p-4 bg-orange-50 rounded-lg hover:bg-orange-100 transition cursor-pointer text-center">
                <div className="text-2xl mb-2">⚙️</div>
                <p className="text-sm font-medium text-slate-900">Settings</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
