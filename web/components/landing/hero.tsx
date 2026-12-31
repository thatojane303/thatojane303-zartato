import NextLink from 'next/link'
import { Button, Heading, Label, Stack, Text } from '@primer/react'
import { Flash } from '@primer/react/deprecated'
import { AlertIcon, ArrowRightIcon, PersonAddIcon } from '@/components/icons'
import { SessionCard } from '@/components/landing/session-card'

export function Hero({ isSignedIn }: { isSignedIn: boolean }) {
  return (
    <section
      style={{
        borderBottom: '1px solid var(--borderColor-default)',
        background:
          'radial-gradient(900px 380px at 12% -30%, var(--bgColor-accent-muted), transparent 72%)',
      }}
    >
      <div
        style={{
          maxWidth: 1120,
          margin: '0 auto',
          paddingBlock: 'var(--base-size-64)',
          paddingInline: 'var(--base-size-24)',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: 'var(--base-size-48)',
            alignItems: 'center',
          }}
        >
          <Stack direction="vertical" gap="normal">
            <Stack direction="horizontal" gap="condensed" wrap="wrap" align="center">
              <Label variant="accent">Gauteng pilot</Label>
              <Label variant="default">Free · In person</Label>
              <Label variant="attention">Testnet only</Label>
            </Stack>

            <Heading as="h1" variant="large" style={{ textWrap: 'balance' }}>
              Learn how a fixed-supply token actually works on Base.
            </Heading>

            <Text
              as="p"
              size="large"
              style={{ color: 'var(--fgColor-muted)', maxWidth: 560 }}
            >
              ZarTATO is a one-sitting workshop for students, builders and the
              potato-market curious. You will trace a 1,000,000,000 ZRT fixed
              supply from the contract to a wallet — and learn to spot the claims
              a token cannot back up.
            </Text>

            <Stack direction="horizontal" gap="condensed" wrap="wrap" align="center">
              {isSignedIn ? (
                <>
                  <Button
                    as={NextLink}
                    href="/register"
                    variant="primary"
                    size="large"
                    leadingVisual={ArrowRightIcon}
                  >
                    Reserve your seat
                  </Button>
                  <Button as={NextLink} href="/ticket" size="large">
                    View my seat pass
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    as={NextLink}
                    href="/auth/sign-up"
                    variant="primary"
                    size="large"
                    leadingVisual={PersonAddIcon}
                  >
                    Reserve a seat
                  </Button>
                  <Button as={NextLink} href="/auth/login" size="large">
                    I already have an account
                  </Button>
                </>
              )}
            </Stack>

            <Text as="p" size="small" style={{ color: 'var(--fgColor-muted)' }}>
              No wallet required to attend. We never ask for a seed phrase or
              private key.
            </Text>
          </Stack>

          <SessionCard />
        </div>

        <div style={{ marginTop: 'var(--base-size-40)' }}>
          <Flash variant="warning">
            <Stack direction="horizontal" gap="condensed" align="start">
              <span style={{ display: 'inline-flex', marginTop: 2 }}>
                <AlertIcon size={16} />
              </span>
              <span>
                ZarTATO is an educational, pre-launch experiment. ZRT has no
                commodity backing, reserve or guaranteed value, and nothing here
                is financial advice. Never send funds or share a private key.
              </span>
            </Stack>
          </Flash>
        </div>
      </div>
    </section>
  )
}
