import type { Metadata } from 'next'
import { AuthShell } from '@/components/auth-shell'
import { SignUpForm } from '@/components/auth/sign-up-form'

export const metadata: Metadata = { title: 'Create an account' }

export default function SignUpPage() {
  return (
    <AuthShell
      title="Create your account"
      description="One account holds one free seat at the workshop. We will email a link to confirm your address."
    >
      <SignUpForm />
    </AuthShell>
  )
}
