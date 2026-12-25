import type { ReactNode } from 'react'
import countrysideImage from '../../assets/images/japan-countryside.jpg'
import { SiteFooter } from './SiteFooter'
import { SiteHeader, type Section } from './SiteHeader'

type PageShellProps = {
  active?: Section
  children: ReactNode
  /** Use "h-dvh" on pages that must fit one screen without scrolling. */
  className?: string
}

export function PageShell({ active, children, className = '' }: PageShellProps) {
  return (
    <main className={`page-shell relative isolate flex min-h-dvh flex-col overflow-hidden ${className}`}>
      <img
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-[-4%] -z-20 h-[108%] w-[108%] max-w-none scale-110 object-cover object-center blur-md"
        src={countrysideImage}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-black/65 via-zinc-950/70 to-zinc-950"
      />
      <SiteHeader active={active} />
      {children}
      <SiteFooter />
    </main>
  )
}
