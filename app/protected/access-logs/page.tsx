import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { Card } from '@/components/ui/card'
import { formatDistanceToNow } from 'date-fns'

export default async function AccessLogsPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/login')
  }

  // Fetch access logs for this patient
  const { data: logs } = await supabase
    .from('access_logs')
    .select('*')
    .eq('patient_id', user.id)
    .order('created_at', { ascending: false })

  return (
    <main className="min-h-screen bg-background py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Access Logs</h1>
          <p className="text-muted-foreground mt-2">
            View all instances when your health profile was accessed
          </p>
        </div>

        {logs && logs.length > 0 ? (
          <div className="space-y-4">
            {logs.map((log, index) => (
              <Card key={index} className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-2xl">
                        {log.access_type === 'emergency' ? '🚑' : '👁️'}
                      </span>
                      <div>
                        <p className="font-semibold text-foreground capitalize">
                          {log.access_type} Access
                        </p>
                        <p className="text-sm text-muted-foreground">
                          IP: {log.accessed_by_ip || 'Unknown'}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">
                      {log.created_at
                        ? formatDistanceToNow(new Date(log.created_at), { addSuffix: true })
                        : 'Unknown time'}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="p-8 text-center">
            <p className="text-lg text-muted-foreground">No access logs yet</p>
            <p className="text-sm text-muted-foreground mt-2">
              Your profile will appear here when emergency responders access it
            </p>
          </Card>
        )}
      </div>
    </main>
  )
}
