import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { Heading, Label, Stack, Text } from '@primer/react'
import { RegisterForm } from '@/components/register-form'
import { Surface } from '@/components/surface'
import { createClient } from '@/lib/supabase/server'

export const metadata: Metadata = { title: 'Reserve your seat' }

export default async function RegisterPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/auth/login?next=/register')

  const { data: existing } = await supabase
    .from('workshop_registrations')
    .select('id')
    .eq('user_id', user.id)
    .maybeSingle()

  if (existing) redirect('/ticket')

  const profileName = user.user_metadata?.full_name
  const suggestedName = typeof profileName === 'string' ? profileName : ''

  return (
    <main
      style={{
        maxWidth: 640,
        margin: '0 auto',
        paddingBlock: 'var(--base-size-48)',
        paddingInline: 'var(--base-size-24)',
      }}
    >
      <Stack direction="vertical" gap="normal">
        <div>
          <Label variant="accent" size="small">
            Registration
          </Label>
        </div>
        <Heading as="h1" variant="large">
          Reserve your seat
        </Heading>
        <Text as="p" style={{ color: 'var(--fgColor-muted)', maxWidth: 520 }}>
          Tell us who is coming. An organiser confirms seats before the session
          and your pass appears on your seat pass page straight away.
        </Text>

        <div style={{ marginTop: 'var(--base-size-8)' }}>
          <Surface>
            <div style={{ padding: 'var(--base-size-24)' }}>
              <RegisterForm
                email={user.email ?? ''}
                suggestedName={suggestedName}
              />
            </div>
          </Surface>
        </div>
      </Stack>
    </main>
  )
}
