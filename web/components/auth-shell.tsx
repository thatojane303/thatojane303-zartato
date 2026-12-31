import type { ReactNode } from 'react'
import { Heading, Stack, Text } from '@primer/react'
import { Surface } from '@/components/surface'

type AuthShellProps = {
  title: string
  description: string
  children: ReactNode
}

export function AuthShell({ title, description, children }: AuthShellProps) {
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
        <Stack direction="vertical" gap="normal" padding="spacious">
          <Stack direction="vertical" gap="condensed">
            <Heading as="h1" variant="medium">
              {title}
            </Heading>
            <Text as="p" size="small" style={{ color: 'var(--fgColor-muted)' }}>
              {description}
            </Text>
          </Stack>
          {children}
        </Stack>
      </Surface>
    </main>
  )
}
