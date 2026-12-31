export const TICKET_STATUSES = ['pending', 'confirmed', 'checked_in', 'declined'] as const

export type TicketStatus = (typeof TICKET_STATUSES)[number]

export type StatusLabelVariant =
  | 'default'
  | 'accent'
  | 'success'
  | 'attention'
  | 'danger'
  | 'done'

export const TICKET_STATUS_META: Record<
  TicketStatus,
  { label: string; variant: StatusLabelVariant; guidance: string }
> = {
  pending: {
    label: 'Pending review',
    variant: 'attention',
    guidance:
      'Your seat is reserved. An organiser confirms seats before the session — check back here.',
  },
  confirmed: {
    label: 'Confirmed',
    variant: 'success',
    guidance: 'You are confirmed. Show this seat pass at the door.',
  },
  checked_in: {
    label: 'Checked in',
    variant: 'done',
    guidance: 'You are checked in. Enjoy the session.',
  },
  declined: {
    label: 'Declined',
    variant: 'danger',
    guidance:
      'This registration was declined. Contact the organiser if you think that is a mistake.',
  },
}

export type Registration = {
  id: string
  user_id: string
  full_name: string
  wallet_address: string | null
  ticket_status: TicketStatus
  consent_at: string | null
  created_at: string
}

export const REGISTRATION_COLUMNS =
  'id, user_id, full_name, wallet_address, ticket_status, consent_at, created_at'

export const WALLET_PATTERN = /^0x[0-9a-fA-F]{40}$/

export const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

export function isTicketStatus(value: string): value is TicketStatus {
  return (TICKET_STATUSES as readonly string[]).includes(value)
}

export function seatCode(id: string): string {
  return `ZRT-${id.replace(/-/g, '').slice(0, 8).toUpperCase()}`
}

export function shortenWallet(address: string): string {
  return `${address.slice(0, 6)}…${address.slice(-4)}`
}

const dateFormatter = new Intl.DateTimeFormat('en-ZA', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})

export function formatDate(value: string): string {
  return dateFormatter.format(new Date(value))
}

// Only same-origin paths are accepted as post-login destinations.
export function safeNextPath(value: string | null | undefined): string {
  if (!value || !value.startsWith('/') || value.startsWith('//')) return '/ticket'
  return value
}
