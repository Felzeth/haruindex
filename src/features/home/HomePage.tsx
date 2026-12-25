import { PageShell } from '../../components/layout/PageShell'

const QUICK_LINKS = [
  {
    href: '/projects',
    title: 'Projects',
    description: 'Small tools, made with care.',
  },
  {
    href: '/members',
    title: 'Members',
    description: 'The people behind Haru Team.',
  },
]

export function HomePage() {
  return (
    <PageShell active="home" className="h-dvh">
      <section className="relative isolate flex min-h-0 flex-1 flex-col overflow-hidden" id="top">
        <div className="flex flex-1 items-center justify-center px-4 pb-4 pt-24 sm:px-6 sm:pt-28">
          <div className="w-full max-w-3xl text-center">
            <p className="text-sm font-medium tracking-[0.2em] text-white/60 uppercase">Haru Team</p>
            <h1 className="mt-6 text-5xl font-semibold tracking-[-0.055em] text-white sm:text-7xl md:text-8xl">
              Hello from Haru.
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-white/65 sm:text-lg">
              It's ironic, isn't it?
            </p>

            <div className="mx-auto mt-10 grid max-w-xl gap-3 text-left sm:grid-cols-2">
              {QUICK_LINKS.map((link) => (
                <a
                  className="group rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.07] focus-visible:-translate-y-1 focus-visible:border-white/40"
                  href={link.href}
                  key={link.href}
                >
                  <span className="flex items-center justify-between gap-3 text-base font-medium text-white">
                    {link.title}
                    <span
                      aria-hidden="true"
                      className="text-white/45 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    >
                      ↗
                    </span>
                  </span>
                  <span className="mt-2 block text-sm leading-6 text-white/55">{link.description}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
