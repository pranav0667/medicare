import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function Page() {
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10 bg-background">
      <div className="w-full max-w-sm">
        <div className="flex flex-col gap-6">
          <div className="text-center mb-4">
            <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-2xl text-center">
                Account Created!
              </CardTitle>
              <CardDescription className="text-center">
                Please confirm your email address
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-sm text-foreground">
                  We&apos;ve sent a confirmation email to your inbox. Click the link in the email to activate your account and start creating your health emergency profile.
                </p>
                
                <div className="bg-muted/50 border border-muted p-4 rounded-lg">
                  <p className="text-xs text-muted-foreground">
                    Didn&apos;t receive an email? Check your spam folder or wait a few moments and try refreshing.
                  </p>
                </div>

                <div className="pt-4 space-y-3">
                  <Link href="/auth/login" className="block">
                    <Button variant="outline" className="w-full">
                      ← Back to Sign In
                    </Button>
                  </Link>
                  <Link href="/" className="block">
                    <Button variant="ghost" className="w-full">
                      Return Home
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
