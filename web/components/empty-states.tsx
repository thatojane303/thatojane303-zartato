'use client'

import { Blankslate } from '@primer/react/experimental'
import { PersonAddIcon } from '@/components/icons'

export function NoSeatBlankslate() {
  return (
    <Blankslate border={false} spacious>
      <Blankslate.Visual>
        <PersonAddIcon size={24} />
      </Blankslate.Visual>
      <Blankslate.Heading as="h2">No seat yet</Blankslate.Heading>
      <Blankslate.Description>
        Reserve a free seat and your seat code will be issued immediately.
      </Blankslate.Description>
      <Blankslate.PrimaryAction href="/register">
        Reserve a seat
      </Blankslate.PrimaryAction>
    </Blankslate>
  )
}

export function NoRegistrationsBlankslate() {
  return (
    <Blankslate border={false} spacious>
      <Blankslate.Heading as="h2">No registrations yet</Blankslate.Heading>
      <Blankslate.Description>
        New workshop registrations appear here as soon as attendees sign up.
      </Blankslate.Description>
    </Blankslate>
  )
}
