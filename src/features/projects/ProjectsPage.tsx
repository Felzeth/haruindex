import { PageShell } from '../../components/layout/PageShell'
import { projects } from '../../data/projects'

export function ProjectsPage() {
  return (
    <PageShell active="projects">
      <section className="flex flex-1 items-center justify-center px-4 pb-10 pt-28 sm:px-6 sm:pt-32">
        <div className="w-full max-w-3xl">
          <div className="text-center">
            <p className="text-sm font-medium tracking-[0.2em] text-white/55 uppercase">Haru Team</p>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-6xl md:text-7xl">Projects</h1>
            <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-white/65 sm:text-lg">
              Small tools, made with care.
            </p>
          </div>

          <ol className="mt-10 divide-y divide-white/10 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] text-left backdrop-blur-md">
            {projects.map((project, index) => (
              <li key={project.name}>
                <a
                  className="group flex items-center gap-4 px-5 py-4 transition-colors duration-200 hover:bg-white/[0.05] focus-visible:bg-white/[0.07] sm:px-6 sm:py-5"
                  href={project.url}
                  rel="noreferrer"
                  target="_blank"
                >
                  <span aria-hidden="true" className="w-7 shrink-0 text-sm tabular-nums text-white/35">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-base font-medium text-white">{project.name}</span>
                    <span className="mt-1 block text-sm leading-6 text-white/55">{project.description}</span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-white/40 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  >
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </PageShell>
  )
}
