'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase-client'
import { Button } from '@/components/ui/button'
import { Navbar } from '@/components/navbar'

interface UserStats {
  total_users: number
  total_patients: number
  total_doctors: number
  recent_accesses: number
}

export default function AdminDashboardPage() {
  const [user, setUser] = useState<any>(null)
  const [stats, setStats] = useState<UserStats | null>(null)
  const [users, setUsers] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('overview')
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push('/auth/login')
        return
      }

      // Check if user is admin
      const { data: profileData } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('id', user.id)
        .single()

      if (!profileData || profileData.user_type !== 'admin') {
        router.push('/dashboard')
        return
      }

      setUser(user)

      // Get statistics
      const { data: allUsers } = await supabase
        .from('user_profiles')
        .select('*')

      if (allUsers) {
        const patients = allUsers.filter(u => u.user_type === 'patient')
        const doctors = allUsers.filter(u => u.user_type === 'doctor')

        setStats({
          total_users: allUsers.length,
          total_patients: patients.length,
          total_doctors: doctors.length,
          recent_accesses: 0,
        })

        setUsers(allUsers)
      }

      setLoading(false)
    }

    getUser()
  }, [supabase, router])

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <p className="text-slate-600">Loading admin dashboard...</p>
      </div>
    )
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900">Admin Dashboard</h1>
            <p className="text-slate-600 mt-2">Manage users and monitor system activity</p>
          </div>

          {/* Tabs */}
          <div className="flex gap-4 mb-8 border-b border-slate-200">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-2 font-medium border-b-2 transition ${
                activeTab === 'overview'
                  ? 'border-b-blue-600 text-blue-600'
                  : 'border-b-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('users')}
              className={`px-4 py-2 font-medium border-b-2 transition ${
                activeTab === 'users'
                  ? 'border-b-blue-600 text-blue-600'
                  : 'border-b-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              Users
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`px-4 py-2 font-medium border-b-2 transition ${
                activeTab === 'settings'
                  ? 'border-b-blue-600 text-blue-600'
                  : 'border-b-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              Settings
            </button>
          </div>

          {/* Overview Tab */}
          {activeTab === 'overview' && stats && (
            <div className="space-y-6">
              {/* Stats Cards */}
              <div className="grid md:grid-cols-4 gap-6">
                <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-l-blue-500">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-600 text-sm">Total Users</p>
                      <p className="text-3xl font-bold text-slate-900">{stats.total_users}</p>
                    </div>
                    <svg className="w-12 h-12 text-blue-100" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                    </svg>
                  </div>
                </div>

                <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-l-green-500">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-600 text-sm">Patients</p>
                      <p className="text-3xl font-bold text-slate-900">{stats.total_patients}</p>
                    </div>
                    <svg className="w-12 h-12 text-green-100" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M11.99 5.52c-2.73 0-5.05 1.96-5.05 4.5s2.33 4.5 5.05 4.5 5.05-1.96 5.05-4.5-2.32-4.5-5.05-4.5zM17.98 15c-1.39-1.9-3.63-3.21-6.15-3.21s-4.77 1.31-6.15 3.21c-1.31 1.71-2.1 3.94-2.1 6.39h16.4c0-2.45-.79-4.68-2.1-6.39z" />
                    </svg>
                  </div>
                </div>

                <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-l-purple-500">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-600 text-sm">Doctors</p>
                      <p className="text-3xl font-bold text-slate-900">{stats.total_doctors}</p>
                    </div>
                    <svg className="w-12 h-12 text-purple-100" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M11.99 5.52c-2.73 0-5.05 1.96-5.05 4.5s2.33 4.5 5.05 4.5 5.05-1.96 5.05-4.5-2.32-4.5-5.05-4.5zM17.98 15c-1.39-1.9-3.63-3.21-6.15-3.21s-4.77 1.31-6.15 3.21c-1.31 1.71-2.1 3.94-2.1 6.39h16.4c0-2.45-.79-4.68-2.1-6.39z" />
                    </svg>
                  </div>
                </div>

                <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-l-orange-500">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-600 text-sm">System Health</p>
                      <p className="text-3xl font-bold text-green-600">Active</p>
                    </div>
                    <svg className="w-12 h-12 text-orange-100" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* System Info */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-lg font-semibold text-slate-900 mb-4">System Information</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-sm text-slate-600">Last System Check</p>
                    <p className="text-slate-900 font-medium">{new Date().toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Database Status</p>
                    <p className="text-green-600 font-medium">✓ Connected</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Authentication</p>
                    <p className="text-green-600 font-medium">✓ Operational</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Emergency Access</p>
                    <p className="text-green-600 font-medium">✓ Enabled</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Users Tab */}
          {activeTab === 'users' && (
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-50 border-b border-slate-200">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Name</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Email</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Type</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Joined</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {users.map((u) => (
                      <tr key={u.id} className="hover:bg-slate-50 transition">
                        <td className="px-6 py-4 text-sm font-medium text-slate-900">{u.full_name}</td>
                        <td className="px-6 py-4 text-sm text-slate-600">{u.email}</td>
                        <td className="px-6 py-4 text-sm">
                          <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                            u.user_type === 'patient'
                              ? 'bg-green-50 text-green-700'
                              : u.user_type === 'doctor'
                              ? 'bg-blue-50 text-blue-700'
                              : 'bg-purple-50 text-purple-700'
                          }`}>
                            {u.user_type === 'patient' ? '👤 Patient' : u.user_type === 'doctor' ? '👨‍⚕️ Doctor' : '⚙️ Admin'}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-600">
                          {new Date(u.created_at).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 text-sm">
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-50 text-green-700">
                            ✓ Active
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Settings Tab */}
          {activeTab === 'settings' && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-lg font-semibold text-slate-900 mb-6">Admin Settings</h2>
              <div className="space-y-6 max-w-2xl">
                <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                  <div>
                    <p className="font-medium text-slate-900">Emergency Access Enabled</p>
                    <p className="text-sm text-slate-600">Allow doctors to access patient profiles</p>
                  </div>
                  <input type="checkbox" defaultChecked className="w-6 h-6" />
                </div>

                <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                  <div>
                    <p className="font-medium text-slate-900">QR Code Generation</p>
                    <p className="text-sm text-slate-600">Allow patients to generate QR codes</p>
                  </div>
                  <input type="checkbox" defaultChecked className="w-6 h-6" />
                </div>

                <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                  <div>
                    <p className="font-medium text-slate-900">Access Logging</p>
                    <p className="text-sm text-slate-600">Log all emergency profile accesses</p>
                  </div>
                  <input type="checkbox" defaultChecked className="w-6 h-6" />
                </div>

                <div className="mt-8">
                  <Button className="bg-blue-600 hover:bg-blue-700">
                    Save Settings
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </>
  )
}
