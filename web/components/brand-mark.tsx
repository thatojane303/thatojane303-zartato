import NextLink from 'next/link'
import { Label, Text } from '@primer/react'

export function BrandMark({ showTag = true }: { showTag?: boolean }) {
  return (
    <NextLink
      href="/"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 'var(--base-size-8)',
        textDecoration: 'none',
        color: 'var(--fgColor-default)',
      }}
    >
      <span
        aria-hidden="true"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 'var(--base-size-28)',
          height: 'var(--base-size-28)',
          borderRadius: 'var(--borderRadius-medium)',
          backgroundColor: 'var(--bgColor-accent-emphasis)',
          color: 'var(--fgColor-onEmphasis)',
          fontFamily: 'var(--fontStack-monospace)',
          fontSize: 'var(--text-caption-size)',
          fontWeight: 700,
        }}
      >
        Z
      </span>
      <Text weight="semibold">ZarTATO</Text>
      {showTag ? (
        <Label size="small" variant="accent">
          Workshop
        </Label>
      ) : null}
    </NextLink>
  )
}
