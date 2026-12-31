import type { Metadata, Viewport } from 'next'
import './globals.css'
import { Providers } from '@/components/providers'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'

export const metadata: Metadata = {
  title: {
    default: 'ZarTATO Workshop — How a fixed-supply token works on Base',
    template: '%s · ZarTATO Workshop',
  },
  description:
    'Free in-person workshop in Gauteng: fixed supply, wallets on Base Sepolia and reading token claims. An educational pilot — ZRT is not an investment.',
}

export const viewport: Viewport = {
  themeColor: '#0d1117',
  colorScheme: 'dark',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      data-color-mode="dark"
      data-light-theme="light"
      data-dark-theme="dark"
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        <Providers>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              minHeight: '100vh',
            }}
          >
            <SiteHeader />
            <div style={{ flex: 1 }}>{children}</div>
            <SiteFooter />
          </div>
        </Providers>
      </body>
    </html>
  )
}
