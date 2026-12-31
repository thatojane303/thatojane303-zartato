'use client'

import { useState } from 'react'
import NextLink from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import {
  Button,
  FormControl,
  Link,
  Stack,
  Text,
  TextInput,
} from '@primer/react'
import { Flash } from '@primer/react/deprecated'
import { KeyIcon, MailIcon } from '@primer/octicons-react'
import { createClient } from '@/lib/supabase/client'
import { loginErrorMessage } from '@/lib/auth-errors'
import { safeNextPath } from '@/lib/registrations'

export function LoginForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  async function handleLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsLoading(true)
    setError(null)

    try {
      const supabase = createClient()
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      })
      if (signInError) throw signInError

      router.push(safeNextPath(searchParams.get('next')))
      router.refresh()
    } catch (caught) {
      setError(loginErrorMessage(caught))
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Stack direction="vertical" gap="normal">
      <form onSubmit={handleLogin}>
        <Stack direction="vertical" gap="normal">
          {error ? <Flash variant="danger">{error}</Flash> : null}

          <FormControl required>
            <FormControl.Label>Email</FormControl.Label>
            <TextInput
              type="email"
              name="email"
              autoComplete="email"
              block
              leadingVisual={MailIcon}
              placeholder="you@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </FormControl>

          <FormControl required>
            <FormControl.Label>Password</FormControl.Label>
            <TextInput
              type="password"
              name="password"
              autoComplete="current-password"
              block
              leadingVisual={KeyIcon}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </FormControl>

          <Button
            type="submit"
            variant="primary"
            block
            loading={isLoading}
            loadingAnnouncement="Signing in"
          >
            {isLoading ? 'Signing in…' : 'Sign in'}
          </Button>
        </Stack>
      </form>

      <Text
        as="p"
        size="small"
        style={{ color: 'var(--fgColor-muted)', textAlign: 'center' }}
      >
        New to the workshop?{' '}
        <Link as={NextLink} href="/auth/sign-up" inline>
          Create an account
        </Link>
      </Text>
    </Stack>
  )
}
