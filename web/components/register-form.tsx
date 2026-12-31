'use client'

import { useActionState, useState } from 'react'
import NextLink from 'next/link'
import {
  Button,
  Checkbox,
  FormControl,
  Stack,
  TextInput,
} from '@primer/react'
import { Flash } from '@primer/react/deprecated'
import { KeyIcon, PersonIcon } from '@/components/icons'
import { registerForWorkshop, type RegisterState } from '@/lib/actions'

const initialState: RegisterState = { error: null }

type RegisterFormProps = {
  email: string
  suggestedName: string
}

export function RegisterForm({ email, suggestedName }: RegisterFormProps) {
  const [fullName, setFullName] = useState(suggestedName)
  const [walletAddress, setWalletAddress] = useState('')
  const [consent, setConsent] = useState(false)
  const [state, formAction, isPending] = useActionState(
    registerForWorkshop,
    initialState,
  )

  return (
    <form action={formAction}>
      <Stack direction="vertical" gap="normal">
        <Flash variant="default">
          You are signed in as {email}. One account holds one seat, and you can
          withdraw at any time from your seat pass.
        </Flash>

        {state.error ? <Flash variant="danger">{state.error}</Flash> : null}

        <FormControl required>
          <FormControl.Label>Full name</FormControl.Label>
          <TextInput
            name="fullName"
            autoComplete="name"
            block
            leadingVisual={PersonIcon}
            placeholder="e.g. Thato Jane"
            maxLength={120}
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
          />
          <FormControl.Caption>
            The name an organiser will match at the door.
          </FormControl.Caption>
        </FormControl>

        <FormControl>
          <FormControl.Label>Wallet address (optional)</FormControl.Label>
          <TextInput
            name="walletAddress"
            block
            monospace
            leadingVisual={KeyIcon}
            placeholder="0x…"
            spellCheck={false}
            autoComplete="off"
            value={walletAddress}
            onChange={(event) => setWalletAddress(event.target.value)}
          />
          <FormControl.Caption>
            A public address only, and only if you already use an EVM wallet.
            Never paste a private key or seed phrase anywhere.
          </FormControl.Caption>
        </FormControl>

        <FormControl required>
          <Checkbox
            name="consent"
            checked={consent}
            onChange={(event) => setConsent(event.target.checked)}
          />
          <FormControl.Label>
            I consent to taking part in this educational session
          </FormControl.Label>
          <FormControl.Caption>
            Your name and optional wallet address are stored for workshop
            administration. Withdrawing from your seat pass page deletes the
            record.
          </FormControl.Caption>
        </FormControl>

        <Stack
          direction="horizontal"
          gap="condensed"
          justify="end"
          wrap="wrap"
        >
          <Button as={NextLink} href="/" variant="invisible">
            Cancel
          </Button>
          <Button
            type="submit"
            variant="primary"
            loading={isPending}
            loadingAnnouncement="Saving your seat"
          >
            {isPending ? 'Saving your seat…' : 'Confirm my seat'}
          </Button>
        </Stack>
      </Stack>
    </form>
  )
}
