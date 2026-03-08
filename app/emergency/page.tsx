'use client'

import Link from 'next/link'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default function EmergencyAccessPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-6">
            <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-4">Emergency Medical Access</h1>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            Access patient medical information quickly and securely during emergencies using various identification methods.
          </p>
        </div>

        {/* Access Methods */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {/* QR Code Access */}
          <Card className="p-6 hover:shadow-lg transition-shadow border-l-4 border-l-green-500">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 rounded-full mb-4">
                <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M3 11h3v2H3zm0 4h3v2H3zm0-8h3v2H3zm3 4h3v2H6zm0-4h3v2H6zm3 4h3v2H9zm0-4h3v2H9zm3 4h3v2h-3zm0-4h3v2h-3zm3 4h3v2h-3zm0-4h3v2h-3z"/>
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">QR Code Scan</h3>
              <p className="text-slate-600 text-sm mb-4">
                Scan patient's QR code from phone, card, or wearable device
              </p>
              <Link href="/doctor/access-by-code">
                <Button className="w-full bg-green-600 hover:bg-green-700">
                  Access by QR Code
                </Button>
              </Link>
            </div>
          </Card>

          {/* Health ID Access */}
          <Card className="p-6 hover:shadow-lg transition-shadow border-l-4 border-l-blue-500">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-full mb-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Health ID</h3>
              <p className="text-slate-600 text-sm mb-4">
                Enter patient's unique health identifier (Alpha Numeric)
              </p>
              <Link href="/emergency/access-by-id">
                <Button className="w-full bg-blue-600 hover:bg-blue-700">
                  Access by Health ID
                </Button>
              </Link>
            </div>
          </Card>

          {/* Mobile OTP (Future) */}
          <Card className="p-6 hover:shadow-lg transition-shadow border-l-4 border-l-gray-400 opacity-60">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-gray-100 rounded-full mb-4">
                <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Mobile + OTP</h3>
              <p className="text-slate-600 text-sm mb-4">
                Verify with patient's mobile number and OTP (Coming Soon)
              </p>
              <Button disabled className="w-full">
                Coming Soon
              </Button>
            </div>
          </Card>

          {/* National ID (Future) */}
          <Card className="p-6 hover:shadow-lg transition-shadow border-l-4 border-l-gray-400 opacity-60">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-gray-100 rounded-full mb-4">
                <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">National ID</h3>
              <p className="text-slate-600 text-sm mb-4">
                Access via government-issued national identification (Future Phase)
              </p>
              <Button disabled className="w-full">
                Future Phase
              </Button>
            </div>
          </Card>

          {/* Facial Recognition (Future) */}
          <Card className="p-6 hover:shadow-lg transition-shadow border-l-4 border-l-gray-400 opacity-60">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-gray-100 rounded-full mb-4">
                <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Facial Recognition</h3>
              <p className="text-slate-600 text-sm mb-4">
                Biometric facial recognition access (Future Phase)
              </p>
              <Button disabled className="w-full">
                Future Phase
              </Button>
            </div>
          </Card>

          {/* Fingerprint (Future) */}
          <Card className="p-6 hover:shadow-lg transition-shadow border-l-4 border-l-gray-400 opacity-60">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-gray-100 rounded-full mb-4">
                <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008.463 11M12 11c0-3.517 1.01-6.799 2.753-9.571m3.44 2.04l-.054.09a13.916 13.916 0 01-2.667 4.35M12 11a2 2 0 100-4 2 2 0 000 4z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Fingerprint</h3>
              <p className="text-slate-600 text-sm mb-4">
                Biometric fingerprint authentication (Future Phase)
              </p>
              <Button disabled className="w-full">
                Future Phase
              </Button>
            </div>
          </Card>
        </div>

        {/* Information Section */}
        <Card className="p-6 bg-blue-50 border-blue-200">
          <div className="text-center">
            <h2 className="text-xl font-semibold text-blue-900 mb-4">Emergency Access Information</h2>
            <div className="grid md:grid-cols-2 gap-6 text-left">
              <div>
                <h3 className="font-semibold text-blue-800 mb-2">For Medical Professionals</h3>
                <ul className="text-blue-700 text-sm space-y-1">
                  <li>• All access attempts are logged and audited</li>
                  <li>• Patient profiles contain critical medical information</li>
                  <li>• Drug allergies are highlighted for immediate attention</li>
                  <li>• Access is restricted to authorized medical personnel</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-blue-800 mb-2">For Patients</h3>
                <ul className="text-blue-700 text-sm space-y-1">
                  <li>• Keep your QR code accessible on your phone</li>
                  <li>• Share your Health ID with trusted medical providers</li>
                  <li>• Update your medical information regularly</li>
                  <li>• Review access logs to monitor who views your data</li>
                </ul>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </main>
  )
}
