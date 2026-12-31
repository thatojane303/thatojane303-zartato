import NextLink from 'next/link'
import { Button, Heading, Stack, Text } from '@primer/react'
import { ArrowRightIcon } from '@/components/icons'
import { Surface } from '@/components/surface'

export function ClosingCta({ isSignedIn }: { isSignedIn: boolean }) {
  return (
    <section
      style={{
        maxWidth: 1120,
        margin: '0 auto',
        paddingBlock: 'var(--base-size-16) var(--base-size-64)',
        paddingInline: 'var(--base-size-24)',
      }}
    >
      <Surface tone="muted">
        <Stack
          direction="vertical"
          gap="normal"
          padding="spacious"
          align="center"
        >
          <Heading as="h2" variant="medium" style={{ textAlign: 'center' }}>
            Seats are limited so the room stays teachable.
          </Heading>
          <Text
            as="p"
            style={{
              color: 'var(--fgColor-muted)',
              textAlign: 'center',
              maxWidth: 460,
            }}
          >
            Register to get a seat code. An organiser confirms seats before the
            session and the venue details follow with that confirmation.
          </Text>
          <Button
            as={NextLink}
            href={isSignedIn ? '/register' : '/auth/sign-up'}
            variant="primary"
            size="large"
            leadingVisual={ArrowRightIcon}
          >
            {isSignedIn ? 'Reserve your seat' : 'Reserve a seat'}
          </Button>
        </Stack>
      </Surface>
    </section>
  )
}
