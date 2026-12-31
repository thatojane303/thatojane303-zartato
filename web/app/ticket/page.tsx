import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { Heading, Label, Stack, Text } from '@primer/react'
import { Flash } from '@primer/react/deprecated'
import { NoSeatBlankslate } from '@/components/empty-states'
import { Surface } from '@/components/surface'
import { TicketCard } from '@/components/ticket-card'
import { WithdrawButton } from '@/components/withdraw-button'
import { REGISTRATION_COLUMNS, type Registration } from '@/lib/registrations'
import { createClient } from '@/lib/supabase/server'

export const metadata: Metadata = { title: 'My seat pass' }

export default async function TicketPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/auth/login?next=/ticket')

  const { data } = await supabase
    .from('workshop_registrations')
    .select(REGISTRATION_COLUMNS)
    .eq('user_id', user.id)
    .maybeSingle()

  const registration = (data as Registration | null) ?? null

  return (
    <main
      style={{
        maxWidth: 720,
        margin: '0 auto',
        paddingBlock: 'var(--base-size-48)',
        paddingInline: 'var(--base-size-24)',
      }}
    >
      <Stack direction="vertical" gap="normal">
        <div>
          <Label variant="accent" size="small">
            Seat pass
          </Label>
        </div>
        <Heading as="h1" variant="large">
          {registration ? 'Your seat for Session 01' : 'Your seat pass'}
        </Heading>
        <Text as="p" style={{ color: 'var(--fgColor-muted)', maxWidth: 520 }}>
          {registration
            ? 'Keep this page handy — an organiser matches your seat code at the door.'
            : 'Once you register, your seat pass and seat code appear here.'}
        </Text>

        {registration ? (
          <>
            <div style={{ marginTop: 'var(--base-size-8)' }}>
              <TicketCard registration={registration} />
            </div>
            <Flash variant="default">
              Anyone with your seat code can find your name at the door, so treat
              it like a ticket. Your wallet address is never required to attend.
            </Flash>
            <div style={{ marginTop: 'var(--base-size-8)' }}>
              {registration.ticket_status === 'checked_in' ? (
                <Text size="small" style={{ color: 'var(--fgColor-muted)' }}>
                  Checked-in registrations are kept for attendance records and
                  can no longer be withdrawn from this page.
                </Text>
              ) : (
                <WithdrawButton />
              )}
            </div>
          </>
        ) : (
          <div style={{ marginTop: 'var(--base-size-8)' }}>
            <Surface>
              <NoSeatBlankslate />
            </Surface>
          </div>
        )}
      </Stack>
    </main>
  )
}
