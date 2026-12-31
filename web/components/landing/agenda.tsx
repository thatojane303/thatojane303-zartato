'use client'

import { Heading, Stack, Text, Timeline } from '@primer/react'
import {
  CheckIcon,
  CodeIcon,
  GlobeIcon,
  GraphIcon,
  MilestoneIcon,
} from '@/components/icons'
import { SectionHeading } from '@/components/section-heading'

const AGENDA = [
  {
    at: '00:00',
    icon: MilestoneIcon,
    title: 'Welcome & consent',
    body: 'What the session is, what it is not, and how to withdraw your details afterwards.',
  },
  {
    at: '00:10',
    icon: CodeIcon,
    title: 'A token that cannot mint',
    body: 'Read the fixed 1,000,000,000 ZRT supply together and see why mint and burn revert.',
  },
  {
    at: '00:30',
    icon: GlobeIcon,
    title: 'Wallets on Base Sepolia',
    body: 'Create or connect a wallet on a test network. No real funds, no private keys on screen.',
  },
  {
    at: '00:50',
    icon: GraphIcon,
    title: 'Market data vs. marketing',
    body: 'Compare a live price source with a local mock feed — and see why a random number is not a market.',
  },
  {
    at: '01:10',
    icon: CheckIcon,
    title: 'Guided task & questions',
    body: 'Work through one short exercise and tell us where the wallet or network confused you.',
  },
]

export function Agenda() {
  return (
    <section
      id="agenda"
      style={{
        borderTop: '1px solid var(--borderColor-default)',
        borderBottom: '1px solid var(--borderColor-default)',
        backgroundColor: 'var(--bgColor-inset)',
        scrollMarginTop: '72px',
      }}
    >
      <div
        style={{
          maxWidth: 1120,
          margin: '0 auto',
          paddingBlock: 'var(--base-size-56)',
          paddingInline: 'var(--base-size-24)',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 'var(--base-size-48)',
          }}
        >
          <Stack direction="vertical" gap="normal">
            <SectionHeading
              eyebrow="Session plan"
              title="Ninety minutes, five blocks, no jargon left unexplained."
            />
            <Text as="p" style={{ color: 'var(--fgColor-muted)', maxWidth: 420 }}>
              ZarTATO is pre-launch, so nothing is sold in the room. The session
              runs entirely on the Base Sepolia test network.
            </Text>
          </Stack>

          <Timeline clipSidebar="both">
            {AGENDA.map((item) => (
              <Timeline.Item key={item.at}>
                <Timeline.Badge>
                  <item.icon size={16} />
                </Timeline.Badge>
                <Timeline.Body>
                  <Stack direction="vertical" gap="tight">
                    <Text
                      size="small"
                      style={{
                        color: 'var(--fgColor-muted)',
                        fontFamily: 'var(--fontStack-monospace)',
                      }}
                    >
                      {item.at}
                    </Text>
                    <Heading as="h3" variant="small">
                      {item.title}
                    </Heading>
                    <Text size="small" style={{ color: 'var(--fgColor-muted)' }}>
                      {item.body}
                    </Text>
                  </Stack>
                </Timeline.Body>
              </Timeline.Item>
            ))}
          </Timeline>
        </div>
      </div>
    </section>
  )
}
