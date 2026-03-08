'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { createClient } from '@/lib/supabase-client'

interface PatientProfile {
  user_id: string
  health_id: string
  date_of_birth: string
  blood_type: string
  allergies: string
  medical_conditions: string
  chronic_conditions: string
  current_medications: any[]
  implants: string
  recent_surgeries: string
  emergency_contacts: any[]
  additional_notes: string
}

interface UserProfile {
  full_name: string
  email: string
}

export default function HealthIdAccessPage() {
  const params = useParams()
  const healthId = params.id as string
  const [patient, setPatient] = useState<PatientProfile | null>(null)
  const [user, setUser] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const supabase = createClient()

  useEffect(() => {
    const fetchPatientData = async () => {
      try {
        // Find patient by health ID
        const { data: patientData, error: patientError } = await supabase
          .from('patient_profiles')
          .select('*')
          .eq('health_id', healthId)
          .single()

        if (patientError || !patientData) {
          setError('Invalid health ID. Please check the ID and try again.')
          setLoading(false)
          return
        }

        // Get user profile
        const { data: userData, error: userError } = await supabase
          .from('user_profiles')
          .select('full_name, email')
          .eq('id', patientData.user_id)
          .single()

        if (userError || !userData) {
          setError('Patient profile not found.')
          setLoading(false)
          return
        }

        // Log access
        await supabase.from('access_logs').insert({
          patient_id: patientData.user_id,
          accessed_at: new Date().toISOString(),
          access_method: 'health_id',
        })

        setPatient(patientData)
        setUser(userData)
      } catch (err: any) {
        setError('An error occurred while retrieving patient information.')
        console.error('Health ID access error:', err)
      } finally {
        setLoading(false)
      }
    }

    if (healthId) {
      fetchPatientData()
    }
  }, [healthId, supabase])

  if (loading) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-full mb-4 animate-spin">
            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <p className="text-slate-600">Loading patient information...</p>
        </div>
      </main>
    )
  }

  if (error) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="max-w-md bg-white rounded-lg shadow-lg p-8 text-center">
          <svg className="w-16 h-16 text-blue-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
          <h1 className="text-2xl font-bold text-slate-900 mb-2">Access Error</h1>
          <p className="text-slate-600">{error}</p>
        </div>
      </main>
    )
  }

  if (!patient || !user) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="max-w-md bg-white rounded-lg shadow-lg p-8 text-center">
          <h1 className="text-2xl font-bold text-slate-900 mb-2">Patient Not Found</h1>
          <p className="text-slate-600">The patient profile associated with this health ID could not be found.</p>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8 border-l-4 border-l-blue-600">
          <div className="flex items-center gap-4 mb-4">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-full">
              <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Health Profile Access</h1>
              <p className="text-slate-600 text-sm">Patient: {user.full_name}</p>
              <p className="text-blue-600 text-xs font-mono">Health ID: {patient.health_id}</p>
            </div>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm text-blue-800">
            <strong>ℹ️ Health ID Access:</strong> This profile was accessed using the patient's unique health identifier. Additional verification may be required.
          </div>
        </div>

        {/* Patient Information - Same comprehensive display as emergency access */}
        <div className="bg-white rounded-lg shadow-md p-8 border-l-4 border-l-blue-600">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">PATIENT MEDICAL PROFILE</h2>
          </div>

          {/* Essential Information Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div>
              <p className="text-xs text-blue-600 font-semibold uppercase tracking-wide">Name</p>
              <p className="text-lg font-bold text-slate-900">{user.full_name}</p>
            </div>
            <div>
              <p className="text-xs text-blue-600 font-semibold uppercase tracking-wide">Age</p>
              <p className="text-lg font-bold text-slate-900">
                {patient.date_of_birth ? 
                  new Date().getFullYear() - new Date(patient.date_of_birth).getFullYear() : 
                  'Not specified'}
              </p>
            </div>
            <div>
              <p className="text-xs text-blue-600 font-semibold uppercase tracking-wide">Blood Group</p>
              <p className="text-lg font-bold text-slate-900">{patient.blood_type || 'Not specified'}</p>
            </div>
          </div>

          {/* Critical Information - HIGHLIGHTED */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-red-700 mb-3 flex items-center gap-2">
              <span className="text-xl">🚨</span> CRITICAL ALLERGIES
            </h3>
            <div className="bg-red-50 border-2 border-red-300 rounded-lg p-4">
              <p className="text-red-800 font-semibold text-lg">
                {patient.allergies || 'No known drug allergies'}
              </p>
            </div>
          </div>

          {/* Medical Conditions */}
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <span className="text-xl">🏥</span> Known Medical Conditions
              </h3>
              <div className="bg-white border border-slate-200 rounded-lg p-4">
                <p className="text-slate-900 whitespace-pre-wrap">
                  {patient.medical_conditions || 'None recorded'}
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <span className="text-xl">📋</span> Chronic Diseases
              </h3>
              <div className="bg-white border border-slate-200 rounded-lg p-4">
                <p className="text-slate-900 whitespace-pre-wrap">
                  {patient.chronic_conditions || 'None recorded'}
                </p>
              </div>
            </div>
          </div>

          {/* Current Medications */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-3 flex items-center gap-2">
              <span className="text-xl">💊</span> Current Medications
            </h3>
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              {patient.current_medications && patient.current_medications.length > 0 ? (
                <div className="space-y-2">
                  {patient.current_medications.map((med: any, index: number) => (
                    <div key={index} className="flex justify-between items-center bg-white p-3 rounded border">
                      <div>
                        <span className="font-semibold text-slate-900">{med.name || med}</span>
                        {med.dosage && <span className="text-slate-600 ml-2">({med.dosage})</span>}
                        {med.frequency && <span className="text-slate-600 ml-2">{med.frequency}</span>}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-slate-900">None recorded</p>
              )}
            </div>
          </div>

          {/* Implants and Surgeries */}
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <span className="text-xl">🔧</span> Implants & Medical Devices
              </h3>
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <p className="text-slate-900 whitespace-pre-wrap">
                  {patient.implants || 'None recorded'}
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <span className="text-xl">🏥</span> Recent Surgeries / Hospitalizations
              </h3>
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                <p className="text-slate-900 whitespace-pre-wrap">
                  {patient.recent_surgeries || 'None recorded'}
                </p>
              </div>
            </div>
          </div>

          {/* Emergency Contacts */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-3 flex items-center gap-2">
              <span className="text-xl">📞</span> Emergency Contacts
            </h3>
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
              {patient.emergency_contacts && patient.emergency_contacts.length > 0 ? (
                <div className="grid md:grid-cols-2 gap-4">
                  {patient.emergency_contacts.map((contact: any, index: number) => (
                    <div key={index} className="bg-white p-3 rounded border">
                      <p className="font-semibold text-slate-900">{contact.name}</p>
                      <p className="text-slate-600">{contact.phone}</p>
                      {contact.relationship && <p className="text-sm text-slate-500">{contact.relationship}</p>}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-slate-900">No emergency contacts recorded</p>
              )}
            </div>
          </div>

          {/* Additional Notes */}
          {patient.additional_notes && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <span className="text-xl">📝</span> Additional Notes
              </h3>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                <p className="text-slate-900 whitespace-pre-wrap">
                  {patient.additional_notes}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Print Button */}
        <div className="mt-8 text-center">
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition font-medium"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4H9a2 2 0 00-2 2v2a2 2 0 002 2h4a2 2 0 002-2v-2a2 2 0 00-2-2m-4-4V9m4 0V9" />
            </svg>
            Print Patient Information
          </button>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-sm text-slate-600">
          <p>This information is accessed using the patient's health ID.</p>
          <p className="mt-1">Access is logged and can be audited by the patient.</p>
        </div>
      </div>
    </main>
  )
}