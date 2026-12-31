import { Heading, Label, Stack, Text } from '@primer/react'
import { Surface } from '@/components/surface'
import {
  TICKET_STATUS_META,
  formatDate,
  seatCode,
  shortenWallet,
  type Registration,
} from '@/lib/registrations'

function Field({
  label,
  value,
  monospace = false,
}: {
  label: string
  value: string
  monospace?: boolean
}) {
  return (
    <Stack direction="vertical" gap="none">
      <Text size="small" style={{ color: 'var(--fgColor-muted)' }}>
        {label}
      </Text>
      <Text
        weight="semibold"
        style={{
          overflowWrap: 'anywhere',
          ...(monospace ? { fontFamily: 'var(--fontStack-monospace)' } : null),
        }}
      >
        {value}
      </Text>
    </Stack>
  )
}

export function TicketCard({ registration }: { registration: Registration }) {
  const meta = TICKET_STATUS_META[registration.ticket_status]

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
          <Stack direction="vertical" gap="none">
            <Text size="small" style={{ color: 'var(--fgColor-muted)' }}>
              ZarTATO workshop · Session 01
            </Text>
            <Text size="large" weight="semibold">
              Seat pass
            </Text>
          </Stack>
          <Label variant={meta.variant} size="large">
            {meta.label}
          </Label>
        </Stack>

        <hr
          style={{
            border: 'none',
            borderTop: '1px dashed var(--borderColor-emphasis)',
            margin: 0,
          }}
        />

        <Stack direction="vertical" gap="tight">
          <Text size="small" style={{ color: 'var(--fgColor-muted)' }}>
            Attendee
          </Text>
          <Heading as="h2" variant="medium">
            {registration.full_name}
          </Heading>
        </Stack>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: 'var(--base-size-16)',
          }}
        >
          <Field label="Seat code" value={seatCode(registration.id)} monospace />
          <Field
            label="Wallet"
            value={
              registration.wallet_address
                ? shortenWallet(registration.wallet_address)
                : 'Not provided'
            }
            monospace={Boolean(registration.wallet_address)}
          />
          <Field label="Registered" value={formatDate(registration.created_at)} />
        </div>

        <hr
          style={{
            border: 'none',
            borderTop: '1px solid var(--borderColor-default)',
            margin: 0,
          }}
        />

        <Text size="small" style={{ color: 'var(--fgColor-muted)' }}>
          {meta.guidance}
        </Text>
      </Stack>
    </Surface>
  )
}
