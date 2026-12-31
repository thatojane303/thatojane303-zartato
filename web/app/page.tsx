import { Agenda } from '@/components/landing/agenda'
import { ClosingCta } from '@/components/landing/closing-cta'
import { Faq } from '@/components/landing/faq'
import { Hero } from '@/components/landing/hero'
import { HowItWorks } from '@/components/landing/how-it-works'
import { LearningOutcomes } from '@/components/landing/learning-outcomes'
import { createClient } from '@/lib/supabase/server'

export default async function HomePage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  const isSignedIn = Boolean(user)

  return (
    <main>
      <Hero isSignedIn={isSignedIn} />
      <LearningOutcomes />
      <Agenda />
      <HowItWorks />
      <Faq />
      <ClosingCta isSignedIn={isSignedIn} />
    </main>
  )
}
