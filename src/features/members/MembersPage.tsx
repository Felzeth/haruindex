import { Crown } from 'lucide-react'
import { PageShell } from '../../components/layout/PageShell'
import { isLeader, members } from '../../data/members'

export function MembersPage() {
  return (
    <PageShell active="members">
      <section className="flex flex-1 items-center justify-center px-4 pb-10 pt-28 sm:px-6 sm:pt-32">
        <div className="w-full max-w-5xl text-center">
          <p className="text-sm font-medium tracking-[0.2em] text-white/55 uppercase">Haru Team</p>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-6xl md:text-7xl">Members</h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-white/65 sm:text-lg">
            Our Slav— I mean, our team.
          </p>

          <div className="mx-auto mt-10 grid max-w-4xl gap-3 text-left sm:grid-cols-2 lg:grid-cols-3">
            {members.map((member) => (
              <a
                className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.07] focus-visible:-translate-y-1 focus-visible:border-white/40"
                href={`/${member.slug}`}
                key={member.slug}
              >
                <span
                  aria-hidden="true"
                  className="grid size-11 shrink-0 place-items-center overflow-hidden rounded-full border border-white/10 bg-white/[0.06] text-sm font-semibold text-white/80"
                >
                  {member.avatar ? (
                    <img alt="" className="size-full object-cover" src={member.avatar} />
                  ) : (
                    member.name.charAt(0)
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2 text-base font-semibold text-white">
                    {member.name}
                    <span
                      aria-hidden="true"
                      className="text-white/40 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    >
                      ↗
                    </span>
                  </span>
                  <span className="mt-1 flex items-center gap-1.5 text-sm text-white/50">
                    {isLeader(member) && (
                      <Crown aria-hidden="true" className="text-violet-300" size={12} />
                    )}
                    {member.role}
                  </span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  )
}
