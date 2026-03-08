'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { createClient } from '@/lib/supabase/client'
import { toast } from 'sonner'

interface HealthProfileFormProps {
  userId: string
  initialData?: any
}

export default function HealthProfileForm({ userId, initialData }: HealthProfileFormProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    date_of_birth: initialData?.date_of_birth || '',
    blood_type: initialData?.blood_type || '',
    allergies: initialData?.allergies || '',
    medical_conditions: initialData?.medical_conditions || '',
    chronic_conditions: initialData?.chronic_conditions || '',
    medications: initialData?.current_medications ? JSON.stringify(initialData.current_medications, null, 2) : '',
    implants: initialData?.implants || '',
    recent_surgeries: initialData?.recent_surgeries || '',
    emergency_contacts: initialData?.emergency_contacts ? JSON.stringify(initialData.emergency_contacts, null, 2) : '[]',
    additional_notes: initialData?.additional_notes || '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const supabase = createClient()
      
      // Parse JSON fields
      let currentMedications = []
      let emergencyContacts = []
      
      try {
        currentMedications = formData.medications ? JSON.parse(formData.medications) : []
      } catch (e) {
        currentMedications = formData.medications ? [formData.medications] : []
      }
      
      try {
        emergencyContacts = formData.emergency_contacts ? JSON.parse(formData.emergency_contacts) : []
      } catch (e) {
        emergencyContacts = []
      }
      
      const { data, error } = await supabase
        .from('patient_profiles')
        .upsert({
          user_id: userId,
          date_of_birth: formData.date_of_birth || null,
          blood_type: formData.blood_type,
          allergies: formData.allergies,
          medical_conditions: formData.medical_conditions,
          chronic_conditions: formData.chronic_conditions,
          current_medications: currentMedications,
          implants: formData.implants,
          recent_surgeries: formData.recent_surgeries,
          emergency_contacts: emergencyContacts,
          additional_notes: formData.additional_notes,
        }, {
          onConflict: 'user_id',
        })
        .select()

      if (error) throw error

      toast.success('Health profile saved successfully!')
      router.push('/protected/dashboard')
      router.refresh()
    } catch (error: any) {
      console.error('[v0] Health profile error:', error)
      toast.error(error.message || 'Failed to save health profile')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="p-6">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Date of Birth
            </label>
            <Input
              name="date_of_birth"
              type="date"
              value={formData.date_of_birth}
              onChange={handleChange}
              className="bg-background"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Blood Type
            </label>
            <Input
              name="blood_type"
              value={formData.blood_type}
              onChange={handleChange}
              placeholder="e.g., O+, A-, B+, AB"
              className="bg-background"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Drug Allergies <span className="text-red-500">*</span>
          </label>
          <Textarea
            name="allergies"
            value={formData.allergies}
            onChange={handleChange}
            placeholder="List any drug allergies (e.g., Penicillin, Sulfa drugs, Aspirin). This will be HIGHLIGHTED in emergency access."
            className="bg-background border-red-300 focus:border-red-500"
            rows={3}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Known Medical Conditions
          </label>
          <Textarea
            name="medical_conditions"
            value={formData.medical_conditions}
            onChange={handleChange}
            placeholder="List any medical conditions (e.g., Cardiac issues, Diabetes, Asthma, Epilepsy)"
            className="bg-background"
            rows={3}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Chronic Diseases
          </label>
          <Textarea
            name="chronic_conditions"
            value={formData.chronic_conditions}
            onChange={handleChange}
            placeholder="List chronic diseases (e.g., Hypertension, Diabetes, Asthma)"
            className="bg-background"
            rows={3}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Current Medications
          </label>
          <Textarea
            name="medications"
            value={formData.medications}
            onChange={handleChange}
            placeholder="List current medications with dosages (JSON format: [{&quot;name&quot;: &quot;Medication&quot;, &quot;dosage&quot;: &quot;10mg&quot;, &quot;frequency&quot;: &quot;daily&quot;}])"
            className="bg-background"
            rows={4}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Implants & Medical Devices
          </label>
          <Textarea
            name="implants"
            value={formData.implants}
            onChange={handleChange}
            placeholder="List any implants or medical devices (e.g., Pacemaker, Stents, Artificial joints, Cochlear implants)"
            className="bg-background"
            rows={3}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Recent Surgeries / Hospitalizations
          </label>
          <Textarea
            name="recent_surgeries"
            value={formData.recent_surgeries}
            onChange={handleChange}
            placeholder="List recent surgeries or hospitalizations with dates"
            className="bg-background"
            rows={3}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Emergency Contacts
          </label>
          <Textarea
            name="emergency_contacts"
            value={formData.emergency_contacts}
            onChange={handleChange}
            placeholder="Emergency contacts in JSON format: [{&quot;name&quot;: &quot;John Doe&quot;, &quot;phone&quot;: &quot;+1234567890&quot;, &quot;relationship&quot;: &quot;Spouse&quot;}]"
            className="bg-background"
            rows={4}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Additional Notes
          </label>
          <Textarea
            name="additional_notes"
            value={formData.additional_notes}
            onChange={handleChange}
            placeholder="Any other important medical information"
            className="bg-background"
            rows={3}
          />
        </div>

        <div className="flex gap-4 pt-4">
          <Button
            type="submit"
            disabled={loading}
            className="bg-primary hover:bg-primary/90 flex-1"
          >
            {loading ? 'Saving...' : 'Save Health Profile'}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => router.back()}
            disabled={loading}
            className="flex-1"
          >
            Cancel
          </Button>
        </div>
      </form>
    </Card>
  )
}
