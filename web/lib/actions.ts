'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import {
  UUID_PATTERN,
  WALLET_PATTERN,
  isTicketStatus,
} from '@/lib/registrations'

export type RegisterState = { error: string | null }

const FULL_NAME_MIN = 2
const FULL_NAME_MAX = 120

export async function registerForWorkshop(
  _previous: RegisterState,
  formData: FormData,
): Promise<RegisterState> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return {
      error: 'Your session has expired. Sign in again to reserve a seat.',
    }
  }

  const fullName = String(formData.get('fullName') ?? '')
    .trim()
    .replace(/\s+/g, ' ')
  const rawWallet = String(formData.get('walletAddress') ?? '').trim()
  const hasConsent = formData.get('consent') === 'on'

  if (fullName.length < FULL_NAME_MIN || fullName.length > FULL_NAME_MAX) {
    return {
      error: `Enter your full name (${FULL_NAME_MIN}–${FULL_NAME_MAX} characters).`,
    }
  }
  if (rawWallet.length > 0 && !WALLET_PATTERN.test(rawWallet)) {
    return {
      error:
        'A wallet address must be 0x followed by 40 hex characters. Leave it blank if you do not have one.',
    }
  }
  if (!hasConsent) {
    return { error: 'Confirm the consent statement before reserving a seat.' }
  }

  const { error } = await supabase.from('workshop_registrations').insert({
    user_id: user.id,
    full_name: fullName,
    wallet_address: rawWallet.length > 0 ? rawWallet.toLowerCase() : null,
    consent_at: new Date().toISOString(),
  })

  if (error) {
    // The one-seat-per-account constraint already holds a row for this user.
    if (error.code === '23505') redirect('/ticket')
    console.error('[v0] registerForWorkshop failed:', error.code, error.message)
    return {
      error: 'We could not save your registration. Please try again.',
    }
  }

  revalidatePath('/ticket')
  revalidatePath('/organizer')
  redirect('/ticket')
}

export type WithdrawState = { error: string | null }

export async function withdrawRegistration(): Promise<WithdrawState> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return { error: 'Your session has expired. Sign in again.' }

  const { error } = await supabase
    .from('workshop_registrations')
    .delete()
    .eq('user_id', user.id)

  if (error) {
    console.error('[v0] withdrawRegistration failed:', error.code, error.message)
    return {
      error: 'We could not withdraw your registration. Please try again.',
    }
  }

  revalidatePath('/ticket')
  revalidatePath('/organizer')
  return { error: null }
}

export async function setTicketStatus(formData: FormData): Promise<void> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/auth/login')

  const registrationId = String(formData.get('registrationId') ?? '')
  const status = String(formData.get('status') ?? '')
  if (!UUID_PATTERN.test(registrationId) || !isTicketStatus(status)) return

  const { data: organizer } = await supabase
    .from('organizers')
    .select('user_id')
    .eq('user_id', user.id)
    .maybeSingle()

  if (!organizer) return

  const { error } = await supabase
    .from('workshop_registrations')
    .update({ ticket_status: status })
    .eq('id', registrationId)

  if (error) {
    console.error('[v0] setTicketStatus failed:', error.code, error.message)
  }

  revalidatePath('/organizer')
  revalidatePath('/ticket')
}
