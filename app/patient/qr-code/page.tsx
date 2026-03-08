'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import QRCode from 'qrcode'
import { createClient } from '@/lib/supabase-client'
import { Button } from '@/components/ui/button'
import { Navbar } from '@/components/navbar'

export default function QRCodePage() {
  const [user, setUser] = useState<any>(null)
  const [qrCode, setQrCode] = useState<string>('')
  const [loading, setLoading] = useState(true)
  const [token, setToken] = useState('')
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push('/auth/login')
        return
      }
      setUser(user)

      // Get or create access token
      const { data: profile } = await supabase
        .from('patient_profiles')
        .select('emergency_access_token')
        .eq('user_id', user.id)
        .single()

      let accessToken = profile?.emergency_access_token

      if (!accessToken) {
        // Generate new token
        accessToken = 'HEALTH-' + Math.random().toString(36).substr(2, 9).toUpperCase()

        await supabase
          .from('patient_profiles')
          .update({ emergency_access_token: accessToken })
          .eq('user_id', user.id)
      }

      setToken(accessToken)

      // Generate QR code
      try {
        const qrUrl = `${window.location.origin}/emergency/access/${accessToken}`
        const qrDataUrl = await QRCode.toDataURL(qrUrl, {
          errorCorrectionLevel: 'H',
          type: 'image/png',
          width: 300,
          margin: 2,
          color: {
            dark: '#000000',
            light: '#FFFFFF',
          },
        })
        setQrCode(qrDataUrl)
      } catch (err) {
        console.error('Error generating QR code:', err)
      }

      setLoading(false)
    }

    getUser()
  }, [supabase, router])

  const downloadQRCode = () => {
    if (!qrCode) return

    const link = document.createElement('a')
    link.href = qrCode
    link.download = 'emergency-health-qr.png'
    link.click()
  }

  const regenerateToken = async () => {
    if (!user) return

    const newToken = 'HEALTH-' + Math.random().toString(36).substr(2, 9).toUpperCase()

    try {
      await supabase
        .from('patient_profiles')
        .update({ emergency_access_token: newToken })
        .eq('user_id', user.id)

      setToken(newToken)

      // Regenerate QR code
      const qrUrl = `${window.location.origin}/emergency/access/${newToken}`
      const qrDataUrl = await QRCode.toDataURL(qrUrl, {
        errorCorrectionLevel: 'H',
        type: 'image/png',
        width: 300,
        margin: 2,
        color: {
          dark: '#000000',
          light: '#FFFFFF',
        },
      })
      setQrCode(qrDataUrl)
    } catch (err) {
      console.error('Error regenerating token:', err)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <p className="text-slate-600">Generating your QR code...</p>
      </div>
    )
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50 py-12">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900">Emergency QR Code</h1>
            <p className="text-slate-600 mt-2">Share this QR code with emergency responders to grant access to your health profile</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            {/* QR Code Display */}
            <div className="mb-8">
              <div className="bg-slate-50 rounded-lg p-8 inline-block border-2 border-slate-200">
                {qrCode && (
                  <img
                    src={qrCode}
                    alt="Emergency Health QR Code"
                    className="w-64 h-64"
                  />
                )}
              </div>
              <p className="text-slate-600 text-sm mt-4">Print or screenshot this QR code</p>
            </div>

            {/* Access Token Info */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8">
              <p className="text-sm text-slate-600 mb-2">Your Access Token:</p>
              <p className="text-lg font-mono font-bold text-slate-900 break-all">{token}</p>
            </div>

            {/* Instructions */}
            <div className="bg-slate-50 rounded-lg p-6 mb-8 text-left">
              <h3 className="font-semibold text-slate-900 mb-3">How to use your QR code:</h3>
              <ol className="space-y-2 text-sm text-slate-600 list-decimal list-inside">
                <li>Keep the QR code with you or share it with trusted people</li>
                <li>In an emergency, responders scan the code to access your health profile</li>
                <li>They will see your medical history, allergies, medications, and emergency contacts</li>
                <li>You can always revoke access by regenerating a new QR code</li>
              </ol>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 justify-center">
              <Button
                onClick={downloadQRCode}
                className="bg-green-600 hover:bg-green-700"
              >
                Download QR Code
              </Button>
              <Button
                onClick={regenerateToken}
                variant="outline"
                className="border-slate-300 text-slate-600 hover:bg-slate-50"
              >
                Regenerate Code
              </Button>
            </div>

            {/* Print Button */}
            <div className="mt-6 pt-6 border-t border-slate-200">
              <Button
                onClick={() => window.print()}
                variant="outline"
                className="border-slate-300 text-slate-600 hover:bg-slate-50"
              >
                Print QR Code
              </Button>
            </div>
          </div>

          {/* Warning */}
          <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <p className="text-sm text-yellow-800">
              ⚠️ <strong>Important:</strong> This QR code grants access to your health profile. Share it only with trusted individuals or keep it safe.
            </p>
          </div>
        </div>
      </main>
    </>
  )
}
