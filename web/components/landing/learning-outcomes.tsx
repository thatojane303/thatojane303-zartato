import { Heading, Stack, Text } from '@primer/react'
import { BeakerIcon, LightBulbIcon, ShieldCheckIcon } from '@/components/icons'
import { SectionHeading } from '@/components/section-heading'
import { Surface } from '@/components/surface'

const OUTCOMES = [
  {
    icon: BeakerIcon,
    title: 'Why the cap matters',
    body: 'Walk through mint and burn reverting, an 18-decimal supply, and why “fixed” is a rule in the contract rather than a promise.',
  },
  {
    icon: LightBulbIcon,
    title: 'How to read a token claim',
    body: 'Separate testable facts from marketing: mock price feeds, faucet tokens on a testnet, and “guaranteed” returns in a group chat.',
  },
  {
    icon: ShieldCheckIcon,
    title: 'Safer wallet habits',
    body: 'Set up or connect an EVM wallet on Base Sepolia, review a transaction before signing, and recognise the most common drains.',
  },
]

export function LearningOutcomes() {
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
          eyebrow="What you will leave with"
          title="Three things you can explain to someone else."
          description="No slides for slides’ sake. Every block ends with something you can repeat, check or demonstrate on your own device."
        />

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: 'var(--base-size-24)',
          }}
        >
          {OUTCOMES.map((outcome) => (
            <Surface key={outcome.title}>
              <Stack direction="vertical" gap="normal" padding="normal">
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 'var(--base-size-32)',
                    height: 'var(--base-size-32)',
                    borderRadius: 'var(--borderRadius-medium)',
                    backgroundColor: 'var(--bgColor-accent-muted)',
                    color: 'var(--fgColor-accent)',
                  }}
                >
                  <outcome.icon size={18} />
                </span>
                <Heading as="h3" variant="small">
                  {outcome.title}
                </Heading>
                <Text size="small" style={{ color: 'var(--fgColor-muted)' }}>
                  {outcome.body}
                </Text>
              </Stack>
            </Surface>
          ))}
        </div>
      </Stack>
    </section>
  )
}
