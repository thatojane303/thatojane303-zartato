'use client'

import { Details, Stack, Text } from '@primer/react'
import { SectionHeading } from '@/components/section-heading'
import { Surface } from '@/components/surface'

const QUESTIONS = [
  {
    question: 'Do I need a crypto wallet or any money?',
    answer:
      'No. The session runs on Base Sepolia, a free test network. If you bring a wallet, use a testnet address only — never enter a seed phrase or private key into any website, including this one.',
  },
  {
    question: 'Is ZRT an investment, or backed by potatoes?',
    answer:
      'Neither. ZRT is a pre-launch teaching artefact with no commodity, reserve, yield or guaranteed value behind it. Nothing in the workshop or on this site is financial advice.',
  },
  {
    question: 'What happens to the details I register with?',
    answer:
      'Your full name and optional wallet address are stored with your account for workshop administration. Withdrawing from your seat pass page deletes that record immediately.',
  },
  {
    question: 'Who is the session for?',
    answer:
      'Adults 18+ — students, builders, traders and curious potato-market regulars. No prior blockchain experience is needed.',
  },
]

export function Faq() {
  return (
    <section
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
        <SectionHeading
          eyebrow="Questions"
          title="Before you reserve a seat."
        />

        <Surface>
          <Stack direction="vertical" gap="none" padding="normal">
            {QUESTIONS.map((item) => (
              <Details key={item.question}>
                <Details.Summary
                  style={{
                    cursor: 'pointer',
                    fontWeight: 600,
                    paddingBlock: 'var(--base-size-8)',
                  }}
                >
                  {item.question}
                </Details.Summary>
                <div style={{ paddingBlock: 'var(--base-size-8)' }}>
                  <Text size="small" style={{ color: 'var(--fgColor-muted)' }}>
                    {item.answer}
                  </Text>
                </div>
              </Details>
            ))}
          </Stack>
        </Surface>
      </div>
    </section>
  )
}
