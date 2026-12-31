import type { Metadata } from 'next'
import NextLink from 'next/link'
import { redirect } from 'next/navigation'
import { Button, CounterLabel, Heading, Label, Stack, Text } from '@primer/react'
import { Flash } from '@primer/react/deprecated'
import { NoRegistrationsBlankslate } from '@/components/empty-states'
import { LockIcon } from '@/components/icons'
import { OrganizerConsole } from '@/components/organizer-console'
import { Surface } from '@/components/surface'
import { REGISTRATION_COLUMNS, type Registration } from '@/lib/registrations'
import { createClient } from '@/lib/supabase/server'

export const metadata: Metadata = { title: 'Organizer console' }

const SUMMARY: { status: Registration['ticket_status']; label: string }[] = [
  { status: 'pending', label: 'Pending' },
  { status: 'confirmed', label: 'Confirmed' },
  { status: 'checked_in', label: 'Checked in' },
  { status: 'declined', label: 'Declined' },
]

export default async function OrganizerPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/auth/login?next=/organizer')

  const { data: organizer } = await supabase
    .from('organizers')
    .select('user_id')
    .eq('user_id', user.id)
    .maybeSingle()

  if (!organizer) {
    return (
      <main
        style={{
          maxWidth: 560,
          margin: '0 auto',
          paddingBlock: 'var(--base-size-64)',
          paddingInline: 'var(--base-size-24)',
        }}
      >
        <Surface>
          <Stack direction="vertical" gap="normal" padding="spacious">
            <Flash variant="warning">
              This console is limited to workshop organisers.
            </Flash>
            <Stack direction="horizontal" gap="condensed" align="center">
              <LockIcon size={16} />
              <Heading as="h1" variant="small">
                Organizer access only
              </Heading>
            </Stack>
            <Text as="p" size="small" style={{ color: 'var(--fgColor-muted)' }}>
              You are signed in as {user.email}, which is not an organiser
              account yet. Ask a workshop organiser to add this address.
            </Text>
            <div>
              <Button as={NextLink} href="/ticket">
                Back to my seat pass
              </Button>
            </div>
          </Stack>
        </Surface>
      </main>
    )
  }

  const { data } = await supabase
    .from('workshop_registrations')
    .select(REGISTRATION_COLUMNS)
    .order('created_at', { ascending: true })

  const registrations = (data as Registration[] | null) ?? []

  return (
    <main
      style={{
        maxWidth: 1120,
        margin: '0 auto',
        paddingBlock: 'var(--base-size-48)',
        paddingInline: 'var(--base-size-24)',
      }}
    >
      <Stack direction="vertical" gap="normal">
        <div>
          <Label variant="accent" size="small">
            Organizer
          </Label>
        </div>
        <Heading as="h1" variant="large">
          Workshop registrations
        </Heading>
        <Text as="p" style={{ color: 'var(--fgColor-muted)', maxWidth: 560 }}>
          Every row is one seat. Status changes are applied immediately and the
          attendee sees the new status on their seat pass.
        </Text>

        <Stack direction="horizontal" gap="normal" wrap="wrap">
          {SUMMARY.map((item) => (
            <Surface key={item.status}>
              <Stack
                direction="horizontal"
                gap="condensed"
                align="center"
                padding="condensed"
              >
                <Text size="small" style={{ color: 'var(--fgColor-muted)' }}>
                  {item.label}
                </Text>
                <CounterLabel>
                  {
                    registrations.filter(
                      (row) => row.ticket_status === item.status,
                    ).length
                  }
                </CounterLabel>
              </Stack>
            </Surface>
          ))}
        </Stack>

        <div style={{ marginTop: 'var(--base-size-8)' }}>
          {registrations.length > 0 ? (
            <OrganizerConsole rows={registrations} />
          ) : (
            <Surface>
              <NoRegistrationsBlankslate />
            </Surface>
          )}
        </div>
      </Stack>
    </main>
  )
}
