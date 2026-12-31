'use client'

import { useState } from 'react'
import NextLink from 'next/link'
import { useRouter } from 'next/navigation'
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
import { signUpErrorMessage } from '@/lib/auth-errors'

const MIN_PASSWORD_LENGTH = 8

export function SignUpForm() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [repeatPassword, setRepeatPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  async function handleSignUp(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)

    if (password.length < MIN_PASSWORD_LENGTH) {
      setError(`Use at least ${MIN_PASSWORD_LENGTH} characters for your password.`)
      return
    }
    if (password !== repeatPassword) {
      setError('Passwords do not match.')
      return
    }

    setIsLoading(true)
    try {
      const supabase = createClient()
      const { data, error: signUpError } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          emailRedirectTo:
            process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL ??
            `${window.location.origin}/auth/callback`,
        },
      })
      if (signUpError) throw signUpError

      if (data.session) {
        router.push('/register')
      } else {
        router.push('/auth/sign-up-success')
      }
      router.refresh()
    } catch (caught) {
      setError(signUpErrorMessage(caught))
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Stack direction="vertical" gap="normal">
      <form onSubmit={handleSignUp}>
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
              autoComplete="new-password"
              block
              leadingVisual={KeyIcon}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
            <FormControl.Caption>
              At least {MIN_PASSWORD_LENGTH} characters.
            </FormControl.Caption>
          </FormControl>

          <FormControl required>
            <FormControl.Label>Repeat password</FormControl.Label>
            <TextInput
              type="password"
              name="repeat-password"
              autoComplete="new-password"
              block
              leadingVisual={KeyIcon}
              value={repeatPassword}
              onChange={(event) => setRepeatPassword(event.target.value)}
            />
          </FormControl>

          <Button
            type="submit"
            variant="primary"
            block
            loading={isLoading}
            loadingAnnouncement="Creating your account"
          >
            {isLoading ? 'Creating an account…' : 'Create account'}
          </Button>
        </Stack>
      </form>

      <Text
        as="p"
        size="small"
        style={{ color: 'var(--fgColor-muted)', textAlign: 'center' }}
      >
        Already registered?{' '}
        <Link as={NextLink} href="/auth/login" inline>
          Sign in
        </Link>
      </Text>
    </Stack>
  )
}
