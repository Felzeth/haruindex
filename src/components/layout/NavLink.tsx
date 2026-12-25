import type { ReactNode } from 'react'

type NavLinkProps = {
  href: string
  active?: boolean
  children: ReactNode
  className?: string
}

export function NavLink({ href, active = false, children, className = '' }: NavLinkProps) {
  return (
    <a
      aria-current={active ? 'page' : undefined}
      className={`inline-flex min-h-10 items-center gap-2 rounded-full px-3.5 text-sm transition-colors duration-200 focus-visible:text-white ${
        active ? 'bg-white/10 text-white' : 'text-white/65 hover:text-white'
      } ${className}`}
      href={href}
    >
      {active && <span aria-hidden="true" className="size-1.5 rounded-full bg-white/60" />}
      {children}
    </a>
  )
}
