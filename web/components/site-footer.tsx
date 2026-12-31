import { Stack, Text } from '@primer/react'

export function SiteFooter() {
  return (
    <footer
      style={{
        borderTop: '1px solid var(--borderColor-default)',
        backgroundColor: 'var(--bgColor-inset)',
      }}
    >
      <div
        style={{
          maxWidth: 1120,
          margin: '0 auto',
          padding: 'var(--base-size-24)',
        }}
      >
        <Stack
          direction="horizontal"
          gap="condensed"
          wrap="wrap"
          justify="space-between"
        >
          <Text size="small" style={{ color: 'var(--fgColor-muted)' }}>
            ZarTATO · Educational fixed-supply ERC-20 experiment for Base
          </Text>
          <Text size="small" style={{ color: 'var(--fgColor-muted)' }}>
            Not financial advice · Never share a seed phrase
          </Text>
        </Stack>
      </div>
    </footer>
  )
}
