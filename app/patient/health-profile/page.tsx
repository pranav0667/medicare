'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase-client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { FieldGroup, Field, FieldLabel } from '@/components/ui/field'
import { Navbar } from '@/components/navbar'

export default function HealthProfilePage() {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const router = useRouter()
  const supabase = createClient()

  const [formData, setFormData] = useState({
    blood_type: '',
    allergies: '',
    medical_conditions: '',
    current_medications: '',
    emergency_contact_name: '',
    emergency_contact_phone: '',
    emergency_contact_relationship: '',
    doctor_name: '',
    doctor_phone: '',
    hospital_preference: '',
  })

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push('/auth/login')
        return
      }
      setUser(user)

      // Get existing profile if any
      const { data: healthData } = await supabase
        .from('patient_profiles')
        .select('*')
        .eq('user_id', user.id)
        .single()

      if (healthData) {
        setFormData(healthData)
      }

      setLoading(false)
    }

    getUser()
  }, [supabase, router])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setSaving(true)

    try {
      // Check if profile exists
      const { data: existing } = await supabase
        .from('patient_profiles')
        .select('id')
        .eq('user_id', user.id)
        .single()

      if (existing) {
        // Update existing
        const { error: updateError } = await supabase
          .from('patient_profiles')
          .update(formData)
          .eq('user_id', user.id)

        if (updateError) throw updateError
      } else {
        // Create new
        const { error: insertError } = await supabase
          .from('patient_profiles')
          .insert({
            user_id: user.id,
            ...formData,
          })

        if (insertError) throw insertError
      }

      setSuccess('Health profile saved successfully!')
      setTimeout(() => router.push('/dashboard'), 2000)
    } catch (err: any) {
      setError(err.message || 'An error occurred while saving your profile')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <p className="text-slate-600">Loading...</p>
      </div>
    )
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900">Health Profile</h1>
            <p className="text-slate-600 mt-2">Keep your medical information up to date for emergency responders</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-8">
            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-md">
                <p className="text-red-800 text-sm">{error}</p>
              </div>
            )}

            {success && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-md">
                <p className="text-green-800 text-sm">{success}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Basic Health Information */}
              <div className="border-b border-slate-200 pb-6">
                <h2 className="text-lg font-semibold text-slate-900 mb-4">Basic Health Information</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <FieldGroup>
                    <Field>
                      <FieldLabel htmlFor="blood_type">Blood Type</FieldLabel>
                      <select
                        id="blood_type"
                        name="blood_type"
                        value={formData.blood_type}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      >
                        <option value="">Select blood type</option>
                        <option value="O+">O+</option>
                        <option value="O-">O-</option>
                        <option value="A+">A+</option>
                        <option value="A-">A-</option>
                        <option value="B+">B+</option>
                        <option value="B-">B-</option>
                        <option value="AB+">AB+</option>
                        <option value="AB-">AB-</option>
                      </select>
                    </Field>
                  </FieldGroup>

                  <FieldGroup>
                    <Field>
                      <FieldLabel htmlFor="allergies">Allergies</FieldLabel>
                      <Input
                        id="allergies"
                        name="allergies"
                        placeholder="e.g., Penicillin, Peanuts"
                        value={formData.allergies}
                        onChange={handleChange}
                      />
                    </Field>
                  </FieldGroup>
                </div>
              </div>

              {/* Medical History */}
              <div className="border-b border-slate-200 pb-6">
                <h2 className="text-lg font-semibold text-slate-900 mb-4">Medical History</h2>
                <div className="space-y-4">
                  <FieldGroup>
                    <Field>
                      <FieldLabel htmlFor="medical_conditions">Medical Conditions</FieldLabel>
                      <textarea
                        id="medical_conditions"
                        name="medical_conditions"
                        placeholder="e.g., Diabetes, Hypertension, Asthma"
                        value={formData.medical_conditions}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        rows={3}
                      />
                    </Field>
                  </FieldGroup>

                  <FieldGroup>
                    <Field>
                      <FieldLabel htmlFor="current_medications">Current Medications</FieldLabel>
                      <textarea
                        id="current_medications"
                        name="current_medications"
                        placeholder="e.g., Aspirin 100mg daily, Metformin 500mg twice daily"
                        value={formData.current_medications}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        rows={3}
                      />
                    </Field>
                  </FieldGroup>
                </div>
              </div>

              {/* Emergency Contact */}
              <div className="border-b border-slate-200 pb-6">
                <h2 className="text-lg font-semibold text-slate-900 mb-4">Emergency Contact</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <FieldGroup>
                    <Field>
                      <FieldLabel htmlFor="emergency_contact_name">Contact Name</FieldLabel>
                      <Input
                        id="emergency_contact_name"
                        name="emergency_contact_name"
                        placeholder="John Doe"
                        value={formData.emergency_contact_name}
                        onChange={handleChange}
                        required
                      />
                    </Field>
                  </FieldGroup>

                  <FieldGroup>
                    <Field>
                      <FieldLabel htmlFor="emergency_contact_phone">Contact Phone</FieldLabel>
                      <Input
                        id="emergency_contact_phone"
                        name="emergency_contact_phone"
                        placeholder="+1 (555) 123-4567"
                        value={formData.emergency_contact_phone}
                        onChange={handleChange}
                        required
                      />
                    </Field>
                  </FieldGroup>

                  <FieldGroup>
                    <Field>
                      <FieldLabel htmlFor="emergency_contact_relationship">Relationship</FieldLabel>
                      <Input
                        id="emergency_contact_relationship"
                        name="emergency_contact_relationship"
                        placeholder="Spouse, Parent, etc."
                        value={formData.emergency_contact_relationship}
                        onChange={handleChange}
                      />
                    </Field>
                  </FieldGroup>
                </div>
              </div>

              {/* Doctor Information */}
              <div className="pb-6">
                <h2 className="text-lg font-semibold text-slate-900 mb-4">Doctor Information</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <FieldGroup>
                    <Field>
                      <FieldLabel htmlFor="doctor_name">Primary Doctor Name</FieldLabel>
                      <Input
                        id="doctor_name"
                        name="doctor_name"
                        placeholder="Dr. Jane Smith"
                        value={formData.doctor_name}
                        onChange={handleChange}
                      />
                    </Field>
                  </FieldGroup>

                  <FieldGroup>
                    <Field>
                      <FieldLabel htmlFor="doctor_phone">Doctor Phone</FieldLabel>
                      <Input
                        id="doctor_phone"
                        name="doctor_phone"
                        placeholder="+1 (555) 234-5678"
                        value={formData.doctor_phone}
                        onChange={handleChange}
                      />
                    </Field>
                  </FieldGroup>

                  <FieldGroup>
                    <Field>
                      <FieldLabel htmlFor="hospital_preference">Preferred Hospital</FieldLabel>
                      <Input
                        id="hospital_preference"
                        name="hospital_preference"
                        placeholder="Central Medical Center"
                        value={formData.hospital_preference}
                        onChange={handleChange}
                      />
                    </Field>
                  </FieldGroup>
                </div>
              </div>

              <div className="flex gap-4">
                <Button type="submit" disabled={saving} className="bg-blue-600 hover:bg-blue-700">
                  {saving ? 'Saving...' : 'Save Profile'}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => router.back()}
                  className="border-slate-300 text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </>
  )
}
