import { Label, Stack, Text } from '@primer/react'
import {
  BookIcon,
  ClockIcon,
  LocationIcon,
  MortarBoardIcon,
  PeopleIcon,
} from '@/components/icons'
import { Surface } from '@/components/surface'

type DetailRowProps = {
  icon: React.ElementType
  label: string
  children: React.ReactNode
}

function DetailRow({ icon: Icon, label, children }: DetailRowProps) {
  return (
    <Stack direction="horizontal" gap="condensed" align="start">
      <span
        style={{
          display: 'inline-flex',
          marginTop: 2,
          color: 'var(--fgColor-muted)',
        }}
      >
        <Icon size={16} />
      </span>
      <Text
        size="small"
        style={{ color: 'var(--fgColor-muted)', flex: '0 0 68px' }}
      >
        {label}
      </Text>
      <Text size="small">{children}</Text>
    </Stack>
  )
}

function Rule({ dashed = false }: { dashed?: boolean }) {
  return (
    <hr
      style={{
        border: 'none',
        borderTop: `1px ${dashed ? 'dashed' : 'solid'} var(--borderColor-default)`,
        margin: 0,
      }}
    />
  )
}

export function SessionCard() {
  return (
    <Surface>
      <Stack direction="vertical" gap="normal" padding="spacious">
        <Stack
          direction="horizontal"
          gap="normal"
          align="center"
          justify="space-between"
          wrap="wrap"
        >
          <Stack direction="horizontal" gap="condensed" align="center">
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 'var(--base-size-40)',
                height: 'var(--base-size-40)',
                borderRadius: 'var(--borderRadius-medium)',
                backgroundColor: 'var(--bgColor-accent-muted)',
                color: 'var(--fgColor-accent)',
              }}
            >
              <MortarBoardIcon size={20} />
            </span>
            <Stack direction="vertical" gap="none">
              <Text size="small" style={{ color: 'var(--fgColor-muted)' }}>
                Session 01
              </Text>
              <Text weight="semibold">Fixed supply, explained</Text>
            </Stack>
          </Stack>
          <Label variant="attention">Dates to be announced</Label>
        </Stack>

        <Rule />

        <Stack direction="vertical" gap="condensed">
          <DetailRow icon={LocationIcon} label="Where">
            In person, Gauteng. Venue shared with confirmed seats.
          </DetailRow>
          <DetailRow icon={ClockIcon} label="Length">
            90 minutes, one guided sitting.
          </DetailRow>
          <DetailRow icon={PeopleIcon} label="Cohort">
            Small group, adults 18+. No experience needed.
          </DetailRow>
          <DetailRow icon={BookIcon} label="Bring">
            Nothing required. A phone or laptop is optional.
          </DetailRow>
        </Stack>

        <Rule dashed />

        <Stack
          direction="horizontal"
          gap="condensed"
          justify="space-between"
          align="center"
          wrap="wrap"
        >
          <Stack direction="vertical" gap="none">
            <Text size="small" style={{ color: 'var(--fgColor-muted)' }}>
              Seat code
            </Text>
            <Text
              weight="semibold"
              style={{ fontFamily: 'var(--fontStack-monospace)' }}
            >
              ZRT-••••••••
            </Text>
          </Stack>
          <Label variant="default">Issued after registration</Label>
        </Stack>
      </Stack>
    </Surface>
  )
}
