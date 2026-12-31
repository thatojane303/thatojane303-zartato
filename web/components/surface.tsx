import type { ReactNode } from 'react'

type SurfaceProps = {
  children: ReactNode
  tone?: 'default' | 'muted'
}

export function Surface({ children, tone = 'default' }: SurfaceProps) {
  return (
    <div
      style={{
        backgroundColor:
          tone === 'muted' ? 'var(--bgColor-muted)' : 'var(--bgColor-default)',
        border: '1px solid var(--borderColor-default)',
        borderRadius: 'var(--borderRadius-large)',
        boxShadow: 'var(--shadow-resting-medium)',
      }}
    >
      {children}
    </div>
  )
}
