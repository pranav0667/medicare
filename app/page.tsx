'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-primary-foreground" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                </svg>
              </div>
              <span className="text-xl font-bold text-primary">HealthAccess</span>
            </div>
            <div className="flex gap-3">
              <Link href="/auth/login">
                <Button variant="outline">
                  Sign In
                </Button>
              </Link>
              <Link href="/auth/signup">
                <Button className="bg-primary hover:bg-primary/90">
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight text-balance">
              Emergency Health Access Made Simple
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Share your critical health information instantly with emergency responders using a secure QR code. Your health data, your control.
            </p>
            <div className="flex gap-4">
              <Link href="/auth/signup">
                <Button size="lg" className="bg-primary hover:bg-primary/90">
                  Create Account
                </Button>
              </Link>
              <Button size="lg" variant="outline">
                Learn More
              </Button>
            </div>
          </div>
          <div className="hidden md:flex items-center justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-accent rounded-lg blur-2xl opacity-20"></div>
              <div className="relative bg-card rounded-lg p-8 border border-border shadow-lg">
                <div className="bg-muted p-4 rounded-lg mb-4 w-48 h-48 flex items-center justify-center mx-auto">
                  <div className="text-center">
                    <svg className="w-32 h-32 text-muted-foreground mx-auto" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M3 11h8V3H3v8zm0 8h8v-8H3v8zm10 0h8V11h-8v8zm0-18v8h8V3h-8z" />
                    </svg>
                    <p className="text-sm text-muted-foreground mt-2">Your QR Code</p>
                  </div>
                </div>
                <p className="text-foreground text-center text-sm font-medium">Scan to access health profile</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground text-center mb-12 text-balance">Why HealthAccess?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Instant Access',
                description: 'Emergency responders can access your health data in seconds via QR code',
                icon: '⚡',
              },
              {
                title: 'Complete Privacy',
                description: 'You control who sees your information and can revoke access anytime',
                icon: '🔒',
              },
              {
                title: 'Always Ready',
                description: 'Your profile is available 24/7 for emergency situations',
                icon: '🏥',
              },
            ].map((feature, index) => (
              <div key={index} className="bg-card rounded-lg p-6 border border-border hover:border-primary/50 transition hover:shadow-md">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">Ready to get started?</h2>
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
          Join thousands of users who are taking control of their emergency health information.
        </p>
        <Link href="/auth/signup">
          <Button size="lg" className="bg-primary hover:bg-primary/90">
            Create Your Account Today
          </Button>
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/20 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-muted-foreground">© 2024 HealthAccess. All rights reserved.</p>
            <div className="flex gap-6 text-muted-foreground">
              <Link href="#" className="hover:text-foreground transition">Privacy</Link>
              <Link href="#" className="hover:text-foreground transition">Terms</Link>
              <Link href="#" className="hover:text-foreground transition">Contact</Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
