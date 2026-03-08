'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase-client'
import { Navbar } from '@/components/navbar'

interface AccessLog {
  id: string
  accessed_at: string
  access_method: string
}

export default function AccessLogsPage() {
  const [user, setUser] = useState<any>(null)
  const [logs, setLogs] = useState<AccessLog[]>([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    const getAccessLogs = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push('/auth/login')
        return
      }
      setUser(user)

      // Get access logs
      const { data: logsData } = await supabase
        .from('access_logs')
        .select('*')
        .eq('patient_id', user.id)
        .order('accessed_at', { ascending: false })

      if (logsData) {
        setLogs(logsData)
      }

      setLoading(false)
    }

    getAccessLogs()
  }, [supabase, router])

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <p className="text-slate-600">Loading access logs...</p>
      </div>
    )
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900">Access Logs</h1>
            <p className="text-slate-600 mt-2">View who has accessed your emergency health profile</p>
          </div>

          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            {logs.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-50 border-b border-slate-200">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Access Date & Time</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Access Method</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {logs.map((log) => (
                      <tr key={log.id} className="hover:bg-slate-50 transition">
                        <td className="px-6 py-4 text-sm text-slate-900">
                          {new Date(log.accessed_at).toLocaleString()}
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-600">
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700">
                            {log.access_method === 'qr_scan' ? '📱 QR Scan' : '🔗 Direct Link'}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm">
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-50 text-green-700">
                            ✓ Accessed
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="p-12 text-center">
                <svg className="w-12 h-12 text-slate-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <h3 className="text-lg font-semibold text-slate-900 mb-1">No access logs yet</h3>
                <p className="text-slate-600">Your emergency health profile hasn't been accessed yet. Access logs will appear here.</p>
              </div>
            )}
          </div>

          {/* Info Box */}
          <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 className="font-semibold text-slate-900 mb-2">About Access Logs</h3>
            <ul className="text-sm text-slate-600 space-y-2 list-disc list-inside">
              <li>Every access to your emergency health profile is recorded</li>
              <li>You can see when and how your profile was accessed</li>
              <li>QR Scan: Someone scanned your emergency QR code</li>
              <li>Direct Link: Someone accessed your profile through a direct link</li>
              <li>All access is logged for your safety and security</li>
            </ul>
          </div>
        </div>
      </main>
    </>
  )
}
