'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { FieldGroup, Field, FieldLabel } from '@/components/ui/field'

export default function AccessByIdPage() {
  const [healthId, setHealthId] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      if (!healthId.trim()) {
        setError('Please enter a health ID')
        setLoading(false)
        return
      }

      // For now, redirect to a page that shows the profile by health ID
      // In a real implementation, this would require additional authentication
      router.push(`/emergency/profile/${encodeURIComponent(healthId.trim())}`)
    } catch (err: any) {
      setError(err.message || 'An error occurred')
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8 py-12 flex items-center justify-center min-h-screen">
        <div className="w-full bg-white rounded-lg shadow-lg p-8">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-slate-900">Access by Health ID</h1>
            <p className="text-slate-600 text-sm mt-1">Enter patient's unique health identifier</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <FieldGroup>
              <Field>
                <FieldLabel>Health ID</FieldLabel>
                <Input
                  type="text"
                  value={healthId}
                  onChange={(e) => setHealthId(e.target.value)}
                  placeholder="Enter health ID (e.g., abc123-def456-ghi789)"
                  className="bg-background"
                  required
                />
              </Field>
            </FieldGroup>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                <p className="text-red-800 text-sm">{error}</p>
              </div>
            )}

            <div className="space-y-3">
              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700"
              >
                {loading ? 'Accessing...' : 'Access Profile'}
              </Button>

              <div className="text-center space-y-2">
                <Link href="/emergency">
                  <Button variant="outline" className="w-full">
                    Back to Emergency Access
                  </Button>
                </Link>
                <p className="text-xs text-slate-500">
                  Note: Health ID access requires additional verification in production
                </p>
              </div>
            </div>
          </form>
        </div>
      </div>
    </main>
  )
}