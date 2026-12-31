import NextLink from 'next/link'
import type { Metadata } from 'next'
import { Button, Heading, Stack, Text } from '@primer/react'
import { AlertIcon } from '@/components/icons'
import { Surface } from '@/components/surface'

export const metadata: Metadata = { title: 'Sign-in problem' }

export default function AuthErrorPage() {
  return (
    <main
      style={{
        maxWidth: 480,
        margin: '0 auto',
        paddingBlock: 'var(--base-size-64)',
        paddingInline: 'var(--base-size-24)',
      }}
    >
      <Surface>
        <Stack direction="vertical" gap="normal" padding="spacious" align="center">
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 'var(--base-size-48)',
              height: 'var(--base-size-48)',
              borderRadius: 'var(--borderRadius-full)',
              backgroundColor: 'var(--bgColor-danger-muted)',
              color: 'var(--fgColor-danger)',
            }}
          >
            <AlertIcon size={24} />
          </span>
          <Heading as="h1" variant="medium" style={{ textAlign: 'center' }}>
            That link did not work
          </Heading>
          <Text
            as="p"
            size="small"
            style={{
              color: 'var(--fgColor-muted)',
              textAlign: 'center',
              maxWidth: 340,
            }}
          >
            The confirmation link may have expired or already been used. Try
            signing in, or create the account again to get a fresh link.
          </Text>
          <Button as={NextLink} href="/auth/login" variant="primary">
            Go to sign in
          </Button>
        </Stack>
      </Surface>
    </main>
  )
}
