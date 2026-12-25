import { useEffect, useRef, useState } from 'react'
import { NavLink } from './NavLink'

export type Section = 'home' | 'projects' | 'members'

const LINKS: { href: string; label: string; section: Section }[] = [
  { href: '/', label: 'Home', section: 'home' },
  { href: '/projects', label: 'Projects', section: 'projects' },
  { href: '/members', label: 'Members', section: 'members' },
]

type SiteHeaderProps = {
  active?: Section
}

export function SiteHeader({ active }: SiteHeaderProps) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return

    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      buttonRef.current?.focus()
    }

    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <header ref={rootRef} className="fixed inset-x-0 top-0 z-20 px-4 pt-4 sm:px-6">
      <div className="relative mx-auto flex max-w-6xl items-start justify-between gap-2">
        <a
          className="inline-flex min-h-10 items-center rounded-full border border-white/10 bg-zinc-950/50 px-4 text-sm font-semibold tracking-tight shadow-2xl shadow-black/10 backdrop-blur-xl transition-colors hover:border-white/20"
          href="/"
        >
          haru<span className="text-white/45">.team</span>
        </a>

        <div className="relative">
          <button
            ref={buttonRef}
            aria-controls="site-menu"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="inline-flex size-10 items-center justify-center rounded-full border border-white/10 bg-zinc-950/50 text-white/75 shadow-2xl shadow-black/10 backdrop-blur-xl transition-colors hover:border-white/25 hover:text-white focus-visible:text-white"
            onClick={() => setOpen((value) => !value)}
            type="button"
          >
            <span aria-hidden="true" className="flex w-4 flex-col gap-1">
              <span
                className={`h-px w-full bg-current transition-transform duration-200 ${
                  open ? 'translate-y-[5px] rotate-45' : ''
                }`}
              />
              <span
                className={`h-px w-full bg-current transition-opacity duration-200 ${
                  open ? 'opacity-0' : ''
                }`}
              />
              <span
                className={`h-px w-full bg-current transition-transform duration-200 ${
                  open ? '-translate-y-[5px] -rotate-45' : ''
                }`}
              />
            </span>
          </button>

          <nav
            aria-hidden={!open}
            aria-label="Main"
            className={`absolute right-0 top-full mt-2 w-44 origin-top-right rounded-2xl border border-white/10 bg-zinc-950/70 p-1.5 shadow-2xl shadow-black/40 backdrop-blur-xl transition-all duration-200 ${
              open ? 'pointer-events-auto scale-100 opacity-100' : 'pointer-events-none scale-95 opacity-0'
            }`}
            id="site-menu"
            inert={!open}
          >
            {LINKS.map((link) => (
              <NavLink active={active === link.section} className="w-full" href={link.href} key={link.href}>
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </div>
    </header>
  )
}
