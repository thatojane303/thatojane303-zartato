import NextLink from 'next/link'
import type { Metadata } from 'next'
import { Button, Heading, Stack, Text } from '@primer/react'
import { MailIcon } from '@/components/icons'
import { Surface } from '@/components/surface'

export const metadata: Metadata = { title: 'Confirm your email' }

export default function SignUpSuccessPage() {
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
              backgroundColor: 'var(--bgColor-accent-muted)',
              color: 'var(--fgColor-accent)',
            }}
          >
            <MailIcon size={24} />
          </span>
          <Heading as="h1" variant="medium" style={{ textAlign: 'center' }}>
            Check your inbox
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
            We sent a confirmation link to your email address. Open it to finish
            creating your account, then reserve your seat.
          </Text>
          <Button as={NextLink} href="/auth/login" variant="primary">
            Back to sign in
          </Button>
        </Stack>
      </Surface>
    </main>
  )
}
