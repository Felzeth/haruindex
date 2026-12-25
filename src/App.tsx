import { PageShell } from './components/layout/PageShell'
import { members } from './data/members'
import { HomePage } from './features/home/HomePage'
import { MemberProfilePage } from './features/members/MemberProfilePage'
import { MembersPage } from './features/members/MembersPage'
import { ProjectsPage } from './features/projects/ProjectsPage'

function NotFound() {
  return (
    <PageShell active="home">
      <section className="flex flex-1 items-center justify-center px-4 pb-8 pt-28 sm:px-6 sm:pt-32">
        <div className="w-full max-w-xl text-center">
          <p className="text-sm font-medium tracking-[0.2em] text-white/55 uppercase">404</p>
          <h1 className="mt-5 text-4xl font-semibold tracking-tight text-white sm:text-6xl">Page not found.</h1>
          <p className="mt-5 text-base text-white/60">That page does not exist. Try the home page.</p>
          <a
            className="mt-8 inline-flex min-h-10 items-center rounded-full border border-white/15 bg-white/[0.05] px-5 py-2.5 text-sm text-white/80 transition-colors hover:border-white/30 hover:bg-white/10 hover:text-white"
            href="/"
          >
            ← Back home
          </a>
        </div>
      </section>
    </PageShell>
  )
}

function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  if (path !== window.location.pathname) {
    window.history.replaceState(null, '', `${path}${window.location.search}${window.location.hash}`)
  }
  if (path === '/') return <HomePage />
  if (path === '/members') return <MembersPage />
  if (path === '/projects') return <ProjectsPage />

  // Member profiles live at /<slug> (e.g. /felzeth); legacy /members/<slug> still resolves.
  const legacySlug = path.startsWith('/members/') ? path.slice('/members/'.length) : null
  const rootSlug = path.startsWith('/') && path !== '/' && !path.slice(1).includes('/') ? path.slice(1) : null
  const slug = (legacySlug ?? rootSlug)?.toLowerCase()
  if (slug) {
    const member = members.find((item) => item.slug === slug)
    if (member) return <MemberProfilePage member={member} />
  }
  return <NotFound />
}

export default App
