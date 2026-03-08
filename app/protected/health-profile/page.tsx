import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import HealthProfileForm from '@/components/health-profile-form'

export default async function HealthProfilePage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/login')
  }

  // Fetch existing patient profile
  const { data: patientProfile } = await supabase
    .from('patient_profiles')
    .select('*')
    .eq('user_id', user.id)
    .single()

  return (
    <main className="min-h-screen bg-background py-8">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Health Profile</h1>
          <p className="text-muted-foreground mt-2">
            {patientProfile ? 'Update your health information' : 'Create your health profile for emergency responders'}
          </p>
        </div>

        <HealthProfileForm userId={user.id} initialData={patientProfile} />
      </div>
    </main>
  )
}
