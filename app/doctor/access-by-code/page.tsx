'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { FieldGroup, Field, FieldLabel } from '@/components/ui/field'
import { Navbar } from '@/components/navbar'

export default function AccessByCodePage() {
  const [code, setCode] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      if (!code.trim()) {
        setError('Please enter an access code')
        setLoading(false)
        return
      }

      // Redirect to emergency access page with the token
      router.push(`/emergency/access/${encodeURIComponent(code.trim())}`)
    } catch (err: any) {
      setError(err.message || 'An error occurred')
      setLoading(false)
    }
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8 py-12 flex items-center justify-center min-h-screen">
          <div className="w-full bg-white rounded-lg shadow-lg p-8">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h1 className="text-2xl font-bold text-slate-900">Patient Access</h1>
                <p className="text-slate-600 text-sm mt-1">Enter health access code</p>
              </div>
              <Link href="/doctor">
                <Button variant="outline" size="sm">Back</Button>
              </Link>
            </div>

            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-md">
                <p className="text-red-800 text-sm">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <p className="text-sm text-blue-800">
                  Enter the health access code provided by the patient. Codes typically look like <strong>HEALTH-XXXXXXXXX</strong>
                </p>
              </div>

              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="code">Health Access Code</FieldLabel>
                  <Input
                    id="code"
                    type="text"
                    placeholder="e.g., HEALTH-ABC123XYZ"
                    value={code}
                    onChange={(e) => setCode(e.target.value.toUpperCase())}
                    required
                    autoComplete="off"
                    className="font-mono text-lg tracking-widest"
                  />
                </Field>
              </FieldGroup>

              <Button type="submit" disabled={loading} className="w-full bg-blue-600 hover:bg-blue-700">
                {loading ? 'Verifying code...' : 'Access Patient Profile'}
              </Button>
            </form>

            {/* Help Section */}
            <div className="mt-8 pt-8 border-t border-slate-200">
              <h3 className="font-semibold text-slate-900 mb-3">Need help?</h3>
              <div className="space-y-3 text-sm text-slate-600">
                <div>
                  <p className="font-medium text-slate-900">Where do I get the code?</p>
                  <p>The patient should provide you with their health access code or QR code. The code grants temporary access to their emergency profile.</p>
                </div>
                <div>
                  <p className="font-medium text-slate-900">Is the code case-sensitive?</p>
                  <p>No, the system converts all codes to uppercase. You can enter codes in any case.</p>
                </div>
                <div>
                  <p className="font-medium text-slate-900">What information will I see?</p>
                  <p>You'll see the patient's blood type, allergies, medications, medical conditions, emergency contacts, and doctor information.</p>
                </div>
              </div>
            </div>

            {/* Alternative Option */}
            <div className="mt-6 pt-6 border-t border-slate-200 text-center">
              <p className="text-slate-600 text-sm mb-3">Have a QR code instead?</p>
              <Link href="/doctor">
                <Button variant="outline" className="w-full">
                  Use QR Scanner
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
