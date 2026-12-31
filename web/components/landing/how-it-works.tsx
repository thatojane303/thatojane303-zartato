import { Heading, Stack, Text } from '@primer/react'
import { SectionHeading } from '@/components/section-heading'
import { Surface } from '@/components/surface'

const STEPS = [
  {
    title: 'Create an account',
    body: 'Email and password. One account holds one seat, and you can sign out at any time.',
  },
  {
    title: 'Register your seat',
    body: 'Your full name and, if you already have one, a wallet address. No wallet? You are still welcome.',
  },
  {
    title: 'Show your seat code',
    body: 'An organiser confirms seats before the session. Your pass lives on your seat pass page.',
  },
]

export function HowItWorks() {
  return (
    <section
      style={{
        maxWidth: 1120,
        margin: '0 auto',
        paddingBlock: 'var(--base-size-56)',
        paddingInline: 'var(--base-size-24)',
      }}
    >
      <Stack direction="vertical" gap="spacious">
        <SectionHeading
          eyebrow="Registration"
          title="Seats are free and confirmed by an organiser."
        />

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: 'var(--base-size-24)',
          }}
        >
          {STEPS.map((step, index) => (
            <Surface key={step.title} tone="muted">
              <Stack direction="vertical" gap="condensed" padding="normal">
                <span
                  aria-hidden="true"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 'var(--base-size-24)',
                    height: 'var(--base-size-24)',
                    borderRadius: 'var(--borderRadius-full)',
                    border: '1px solid var(--borderColor-emphasis)',
                    color: 'var(--fgColor-muted)',
                    fontFamily: 'var(--fontStack-monospace)',
                    fontSize: 'var(--text-caption-size)',
                  }}
                >
                  {index + 1}
                </span>
                <Heading as="h3" variant="small">
                  {step.title}
                </Heading>
                <Text size="small" style={{ color: 'var(--fgColor-muted)' }}>
                  {step.body}
                </Text>
              </Stack>
            </Surface>
          ))}
        </div>
      </Stack>
    </section>
  )
}
