import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

// Rate limiting store (in production, use Redis)
const requestCounts: Record<string, number[]> = {}

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const oneMinuteAgo = now - 60000

  if (!requestCounts[ip]) {
    requestCounts[ip] = []
  }

  // Clean old requests
  requestCounts[ip] = requestCounts[ip].filter(time => time > oneMinuteAgo)

  // Check if limit exceeded (10 requests per minute)
  if (requestCounts[ip].length >= 10) {
    return true
  }

  requestCounts[ip].push(now)
  return false
}

export async function GET(request: NextRequest) {
  try {
    const ip = request.headers.get('x-forwarded-for') || 'unknown'

    // Rate limiting
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: 'Too many requests' },
        { status: 429 }
      )
    }

    const token = request.nextUrl.searchParams.get('token')

    if (!token) {
      return NextResponse.json(
        { error: 'Token is required' },
        { status: 400 }
      )
    }

    const supabase = await createClient()

    // Fetch the patient profile using the emergency token
    const { data: profile, error } = await supabase
      .from('patient_profiles')
      .select('*, users(email)')
      .eq('emergency_token', token)
      .single()

    if (error || !profile) {
      return NextResponse.json(
        { error: 'Patient profile not found' },
        { status: 404 }
      )
    }

    // Log the access
    await supabase.from('access_logs').insert({
      patient_id: profile.id,
      accessed_by_ip: ip,
      access_type: 'emergency',
    })

    // Return health profile (excluding sensitive data like password)
    const { users, ...profileData } = profile
    return NextResponse.json({
      patient: {
        ...profileData,
        email: users?.email,
      },
    })
  } catch (error) {
    console.error('[v0] Emergency access error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
