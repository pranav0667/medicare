import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import SignOutButton from '@/components/sign-out-button'

export default async function ProfilePage() {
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

  return (
    <main className="min-h-screen bg-background py-8">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Account Settings</h1>
          <p className="text-muted-foreground mt-2">Manage your account information</p>
        </div>

        {/* Profile Information */}
        <Card className="p-6 mb-6">
          <h2 className="text-xl font-bold text-foreground mb-6">Account Information</h2>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground">Email</p>
              <p className="text-lg font-semibold text-foreground">{user.email}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Full Name</p>
              <p className="text-lg font-semibold text-foreground">{profile?.full_name || 'Not set'}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Account Type</p>
              <p className="text-lg font-semibold text-foreground capitalize">{profile?.role || 'patient'}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Account Created</p>
              <p className="text-lg font-semibold text-foreground">
                {user.created_at ? new Date(user.created_at).toLocaleDateString() : 'Unknown'}
              </p>
            </div>
          </div>
        </Card>

        {/* Actions */}
        <Card className="p-6 mb-6">
          <h2 className="text-xl font-bold text-foreground mb-4">Actions</h2>
          <div className="space-y-3">
            <Link href="/protected/dashboard">
              <Button variant="outline" className="w-full justify-start">
                ← Back to Dashboard
              </Button>
            </Link>
            <SignOutButton />
          </div>
        </Card>

        {/* Danger Zone */}
        <Card className="p-6 border-destructive/30 bg-destructive/5">
          <h2 className="text-xl font-bold text-destructive mb-4">Danger Zone</h2>
          <p className="text-sm text-muted-foreground mb-4">
            Be careful - these actions cannot be undone
          </p>
          <Button variant="destructive" className="w-full">
            Delete Account
          </Button>
        </Card>
      </div>
    </main>
  )
}
