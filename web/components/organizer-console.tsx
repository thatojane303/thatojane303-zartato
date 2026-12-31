'use client'

import { Button, Label, Stack, Text } from '@primer/react'
import { DataTable, Table } from '@primer/react/experimental'
import { setTicketStatus } from '@/lib/actions'
import {
  TICKET_STATUS_META,
  formatDate,
  seatCode,
  shortenWallet,
  type Registration,
  type TicketStatus,
} from '@/lib/registrations'

type RowAction = {
  status: TicketStatus
  label: string
  variant: 'primary' | 'default' | 'danger'
}

function rowActions(status: TicketStatus): RowAction[] {
  switch (status) {
    case 'pending':
      return [
        { status: 'confirmed', label: 'Confirm', variant: 'primary' },
        { status: 'declined', label: 'Decline', variant: 'danger' },
      ]
    case 'confirmed':
      return [
        { status: 'checked_in', label: 'Check in', variant: 'primary' },
        { status: 'declined', label: 'Decline', variant: 'danger' },
      ]
    case 'checked_in':
      return [{ status: 'confirmed', label: 'Undo check-in', variant: 'default' }]
    case 'declined':
      return [{ status: 'confirmed', label: 'Confirm', variant: 'primary' }]
  }
}

export function OrganizerConsole({ rows }: { rows: Registration[] }) {
  return (
    <Table.Container>
      <Table.Title as="h2" id="registrations-title">
        Registrations
      </Table.Title>
      <Table.Subtitle as="p" id="registrations-subtitle">
        Confirm seats, check attendees in at the door, or decline a registration.
      </Table.Subtitle>
      <DataTable
        aria-labelledby="registrations-title"
        aria-describedby="registrations-subtitle"
        data={rows}
        initialSortColumn="created_at"
        initialSortDirection="ASC"
        columns={[
          {
            header: 'Attendee',
            field: 'full_name',
            rowHeader: true,
            renderCell: (row: Registration) => (
              <Stack direction="vertical" gap="none">
                <Text weight="semibold">{row.full_name}</Text>
                <Text
                  size="small"
                  style={{
                    color: 'var(--fgColor-muted)',
                    fontFamily: 'var(--fontStack-monospace)',
                  }}
                >
                  {seatCode(row.id)}
                </Text>
              </Stack>
            ),
          },
          {
            header: 'Wallet',
            field: 'wallet_address',
            renderCell: (row: Registration) =>
              row.wallet_address ? (
                <Text
                  size="small"
                  style={{ fontFamily: 'var(--fontStack-monospace)' }}
                >
                  {shortenWallet(row.wallet_address)}
                </Text>
              ) : (
                <Text size="small" style={{ color: 'var(--fgColor-muted)' }}>
                  Not provided
                </Text>
              ),
          },
          {
            header: 'Status',
            field: 'ticket_status',
            renderCell: (row: Registration) => (
              <Label variant={TICKET_STATUS_META[row.ticket_status].variant}>
                {TICKET_STATUS_META[row.ticket_status].label}
              </Label>
            ),
          },
          {
            header: 'Registered',
            field: 'created_at',
            sortBy: true,
            renderCell: (row: Registration) => (
              <Text size="small" style={{ color: 'var(--fgColor-muted)' }}>
                {formatDate(row.created_at)}
              </Text>
            ),
          },
          {
            id: 'actions',
            header: 'Actions',
            renderCell: (row: Registration) => (
              <form action={setTicketStatus}>
                <input type="hidden" name="registrationId" value={row.id} />
                <Stack direction="horizontal" gap="condensed" wrap="wrap">
                  {rowActions(row.ticket_status).map((action) => (
                    <Button
                      key={action.status}
                      type="submit"
                      name="status"
                      value={action.status}
                      size="small"
                      variant={action.variant}
                    >
                      {action.label}
                    </Button>
                  ))}
                </Stack>
              </form>
            ),
          },
        ]}
      />
    </Table.Container>
  )
}
