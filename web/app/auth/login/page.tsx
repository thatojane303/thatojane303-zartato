import { Suspense } from 'react'
import type { Metadata } from 'next'
import { Spinner } from '@primer/react'
import { AuthShell } from '@/components/auth-shell'
import { LoginForm } from '@/components/auth/login-form'

export const metadata: Metadata = { title: 'Sign in' }

export default function LoginPage() {
  return (
    <AuthShell
      title="Sign in"
      description="Sign in to reserve a seat and open your seat pass."
    >
      <Suspense fallback={<Spinner srText="Loading the sign-in form" />}>
        <LoginForm />
      </Suspense>
    </AuthShell>
  )
}
