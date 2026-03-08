import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { Card } from '@/components/ui/card'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default async function AdminDashboardPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/login')
  }

  // Check if user is admin
  const { data: profile } = await supabase
    .from('user_profiles')
    .select('*')
    .eq('user_id', user.id)
    .single()

  if (profile?.role !== 'admin') {
    redirect('/protected/dashboard')
  }

  // Fetch statistics
  const { data: allUsers } = await supabase
    .from('user_profiles')
    .select('*')

  const { data: patientProfiles } = await supabase
    .from('patient_profiles')
    .select('*')

  const { data: accessLogs } = await supabase
    .from('access_logs')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(10)

  const totalUsers = allUsers?.length || 0
  const patientCount = patientProfiles?.length || 0
  const recentAccess = accessLogs?.length || 0

  return (
    <main className="min-h-screen bg-background py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground">Admin Dashboard</h1>
            <p className="text-muted-foreground mt-2">Hospital Management System</p>
          </div>
          <Link href="/protected/profile">
            <Button variant="outline">Profile</Button>
          </Link>
        </div>

        {/* Statistics */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Users</p>
                <p className="text-3xl font-bold text-foreground mt-2">{totalUsers}</p>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary text-xl">
                👥
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Patients</p>
                <p className="text-3xl font-bold text-foreground mt-2">{patientCount}</p>
              </div>
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center text-secondary text-xl">
                📋
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Emergency Accesses</p>
                <p className="text-3xl font-bold text-foreground mt-2">{recentAccess}</p>
              </div>
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center text-accent text-xl">
                🚑
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">System Status</p>
                <p className="text-3xl font-bold text-foreground mt-2 flex items-center gap-2">
                  <span className="w-3 h-3 bg-green-500 rounded-full inline-block"></span>
                  Online
                </p>
              </div>
              <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center text-green-500 text-xl">
                ✓
              </div>
            </div>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* Quick Actions */}
          <Card className="p-6 md:col-span-1">
            <h2 className="text-xl font-bold text-foreground mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <Link href="/admin/users">
                <Button variant="outline" className="w-full justify-start">
                  Manage Users
                </Button>
              </Link>
              <Link href="/admin/reports">
                <Button variant="outline" className="w-full justify-start">
                  View Reports
                </Button>
              </Link>
              <Link href="/admin/settings">
                <Button variant="outline" className="w-full justify-start">
                  System Settings
                </Button>
              </Link>
            </div>
          </Card>

          {/* Recent Access Logs */}
          <Card className="p-6 md:col-span-2">
            <h2 className="text-xl font-bold text-foreground mb-4">Recent Emergency Accesses</h2>
            {accessLogs && accessLogs.length > 0 ? (
              <div className="space-y-3">
                {accessLogs.map((log, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                    <div>
                      <p className="text-sm font-semibold text-foreground">Emergency Access</p>
                      <p className="text-xs text-muted-foreground">IP: {log.accessed_by_ip || 'Unknown'}</p>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {log.created_at ? new Date(log.created_at).toLocaleDateString() : 'Unknown'}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-center py-8">No access logs yet</p>
            )}
          </Card>
        </div>
      </div>
    </main>
  )
}
