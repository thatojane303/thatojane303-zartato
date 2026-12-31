'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { Button, Stack } from '@primer/react'
import { Flash } from '@primer/react/deprecated'
import { TrashIcon } from '@primer/octicons-react'
import { withdrawRegistration } from '@/lib/actions'

export function WithdrawButton() {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)

  function handleWithdraw() {
    const confirmed = window.confirm(
      'Withdraw your workshop registration? Your seat is released and your name and wallet address are deleted.',
    )
    if (!confirmed) return

    setError(null)
    startTransition(async () => {
      const result = await withdrawRegistration()
      if (result.error) {
        setError(result.error)
        return
      }
      router.push('/')
      router.refresh()
    })
  }

  return (
    <Stack direction="vertical" gap="condensed">
      {error ? <Flash variant="danger">{error}</Flash> : null}
      <div>
        <Button
          variant="danger"
          leadingVisual={TrashIcon}
          loading={isPending}
          loadingAnnouncement="Withdrawing your registration"
          onClick={handleWithdraw}
        >
          Withdraw registration
        </Button>
      </div>
    </Stack>
  )
}
