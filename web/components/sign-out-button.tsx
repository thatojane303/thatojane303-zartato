'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@primer/react'
import { SignOutIcon } from '@primer/octicons-react'
import { createClient } from '@/lib/supabase/client'

export function SignOutButton() {
  const router = useRouter()
  const [isSigningOut, setIsSigningOut] = useState(false)

  async function handleSignOut() {
    setIsSigningOut(true)
    await createClient().auth.signOut()
    router.push('/')
    router.refresh()
    setIsSigningOut(false)
  }

  return (
    <Button
      size="small"
      variant="default"
      leadingVisual={SignOutIcon}
      loading={isSigningOut}
      onClick={handleSignOut}
    >
      Sign out
    </Button>
  )
}
