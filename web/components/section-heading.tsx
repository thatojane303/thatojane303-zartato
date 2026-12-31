import { Heading, Label, Stack, Text } from '@primer/react'

type SectionHeadingProps = {
  eyebrow: string
  title: string
  description?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div style={{ maxWidth: 640 }}>
      <Stack direction="vertical" gap="condensed">
        <div>
          <Label variant="accent" size="small">
            {eyebrow}
          </Label>
        </div>
        <Heading as="h2" variant="medium" style={{ textWrap: 'balance' }}>
          {title}
        </Heading>
        {description ? (
          <Text as="p" style={{ color: 'var(--fgColor-muted)' }}>
            {description}
          </Text>
        ) : null}
      </Stack>
    </div>
  )
}
