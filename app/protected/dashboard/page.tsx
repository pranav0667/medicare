import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import DashboardComponent from '@/components/dashboard'

export default async function DashboardPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/login')
  }

  // Fetch user profile
  const { data: profile } = await supabase
    .from('user_profiles')
    .select('*')
    .eq('user_id', user.id)
    .single()

  // Fetch patient profile
  const { data: patientProfile } = await supabase
    .from('patient_profiles')
    .select('*')
    .eq('user_id', user.id)
    .single()

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground">Dashboard</h1>
            <p className="text-muted-foreground mt-2">Welcome back, {profile?.full_name || user.email}</p>
          </div>
          <div className="flex gap-3">
            <Link href="/protected/profile">
              <Button variant="outline">Profile Settings</Button>
            </Link>
            <Link href="/protected/health-profile">
              <Button className="bg-primary hover:bg-primary/90">
                {patientProfile ? 'Update Health Profile' : 'Create Health Profile'}
              </Button>
            </Link>
          </div>
        </div>

        <DashboardComponent user={user} profile={profile} patientProfile={patientProfile} />
      </div>
    </main>
  )
}
