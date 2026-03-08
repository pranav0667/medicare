'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import QRCodeComponent from './qr-code'
import Link from 'next/link'

interface DashboardProps {
  user: any
  profile: any
  patientProfile: any
}

export default function DashboardComponent({ user, profile, patientProfile }: DashboardProps) {
  const [qrVisible, setQrVisible] = useState(false)

  return (
    <div className="grid gap-6">
      {/* Quick Stats */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Profile Status</p>
              <p className="text-2xl font-bold text-foreground mt-2">
                {patientProfile ? '✓ Active' : '⚠ Incomplete'}
              </p>
            </div>
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary text-xl">
              📋
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Account Type</p>
              <p className="text-2xl font-bold text-foreground mt-2">Patient</p>
            </div>
            <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center text-secondary text-xl">
              👤
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Emergency Ready</p>
              <p className="text-2xl font-bold text-foreground mt-2">
                {patientProfile ? '✓ Yes' : '✗ No'}
              </p>
            </div>
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center text-accent text-xl">
              🚑
            </div>
          </div>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid md:grid-cols-3 gap-6">
        {/* Health Profile Section */}
        <div className="md:col-span-2">
          <Card className="p-6">
            <h2 className="text-2xl font-bold text-foreground mb-4">Health Profile</h2>
            {patientProfile ? (
              <div className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Blood Type</p>
                    <p className="text-lg font-semibold text-foreground">{patientProfile.blood_type || 'Not specified'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Allergies</p>
                    <p className="text-lg font-semibold text-foreground">{patientProfile.allergies ? 'Yes' : 'None'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Medical Conditions</p>
                    <p className="text-lg font-semibold text-foreground">{patientProfile.medical_conditions ? 'Yes' : 'None'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Medications</p>
                    <p className="text-lg font-semibold text-foreground">{patientProfile.medications ? 'Yes' : 'None'}</p>
                  </div>
                </div>
                <div className="pt-4 border-t border-border">
                  <Link href="/protected/health-profile">
                    <Button variant="outline" className="w-full">
                      Edit Health Profile
                    </Button>
                  </Link>
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-muted-foreground mb-4">No health profile created yet</p>
                <Link href="/protected/health-profile">
                  <Button className="bg-primary hover:bg-primary/90">
                    Create Your Health Profile
                  </Button>
                </Link>
              </div>
            )}
          </Card>
        </div>

        {/* QR Code Section */}
        <div>
          <Card className="p-6">
            <h2 className="text-xl font-bold text-foreground mb-4">Emergency QR Code</h2>
            {patientProfile ? (
              <div className="space-y-4">
                {qrVisible && (
                  <div className="bg-muted p-4 rounded-lg">
                    <QRCodeComponent token={patientProfile.emergency_token} size={200} />
                  </div>
                )}
                <Button
                  onClick={() => setQrVisible(!qrVisible)}
                  className="w-full bg-primary hover:bg-primary/90"
                >
                  {qrVisible ? 'Hide QR Code' : 'Show QR Code'}
                </Button>
                <p className="text-xs text-muted-foreground text-center">
                  Emergency responders can scan this to access your health profile
                </p>
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-sm text-muted-foreground">
                  Create a health profile to generate your QR code
                </p>
              </div>
            )}
          </Card>
        </div>
      </div>

      {/* Quick Actions */}
      <Card className="p-6">
        <h2 className="text-xl font-bold text-foreground mb-4">Quick Actions</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <Link href="/protected/health-profile">
            <Button variant="outline" className="w-full">
              Update Health Info
            </Button>
          </Link>
          <Link href="/protected/profile">
            <Button variant="outline" className="w-full">
              Manage Account
            </Button>
          </Link>
          <Link href="/protected/access-logs">
            <Button variant="outline" className="w-full">
              View Access Logs
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  )
}
