import NextLink from 'next/link'
import { Button, Link, Stack, Text } from '@primer/react'
import { BrandMark } from '@/components/brand-mark'
import { SignOutButton } from '@/components/sign-out-button'
import { createClient } from '@/lib/supabase/server'

export async function SiteHeader() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  let isOrganizer = false
  if (user) {
    const { data } = await supabase
      .from('organizers')
      .select('user_id')
      .eq('user_id', user.id)
      .maybeSingle()
    isOrganizer = Boolean(data)
  }

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 10,
        borderBottom: '1px solid var(--borderColor-default)',
        backgroundColor: 'var(--bgColor-default)',
      }}
    >
      <div
        style={{
          maxWidth: 1120,
          margin: '0 auto',
          paddingBlock: 'var(--base-size-12)',
          paddingInline: 'var(--base-size-24)',
        }}
      >
        <Stack
          direction="horizontal"
          align="center"
          justify="space-between"
          gap="normal"
          wrap="wrap"
        >
          <Stack direction="horizontal" align="center" gap="spacious" wrap="wrap">
            <BrandMark />
            {user ? (
              <Stack direction="horizontal" gap="normal" wrap="wrap" align="center">
                <Link as={NextLink} href="/ticket" muted>
                  My seat pass
                </Link>
                {isOrganizer ? (
                  <Link as={NextLink} href="/organizer" muted>
                    Organizer
                  </Link>
                ) : null}
              </Stack>
            ) : (
              <Link as={NextLink} href="/#agenda" muted>
                Session plan
              </Link>
            )}
          </Stack>

          {user ? (
            <Stack direction="horizontal" gap="condensed" align="center" wrap="wrap">
              <Text size="small" style={{ color: 'var(--fgColor-muted)' }}>
                {user.email}
              </Text>
              <SignOutButton />
            </Stack>
          ) : (
            <Stack direction="horizontal" gap="condensed" align="center" wrap="wrap">
              <Button as={NextLink} href="/auth/login" size="small" variant="invisible">
                Sign in
              </Button>
              <Button as={NextLink} href="/auth/sign-up" size="small" variant="primary">
                Reserve a seat
              </Button>
            </Stack>
          )}
        </Stack>
      </div>
    </header>
  )
}
