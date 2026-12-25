import { Crown } from 'lucide-react'
import { PageShell } from '../../components/layout/PageShell'
import { isLeader, type Member } from '../../data/members'
import FelzethProfile from '../profiles/felzeth/FelzethProfile'
import RekProfile from '../profiles/rek/RekProfile'

type Props = { member: Member }

function DefaultProfile({ member }: Props) {
  return (
    <PageShell active="members">
      <section className="flex flex-1 items-center justify-center px-4 pb-10 pt-28 sm:px-6 sm:pt-32">
        <div className="w-full max-w-2xl">
          <a
            className="inline-flex min-h-10 items-center gap-1.5 text-sm text-white/55 transition-colors duration-200 hover:text-white focus-visible:text-white"
            href="/members"
          >
            ← All members
          </a>

          <article className="mt-6 rounded-3xl border border-white/10 bg-white/[0.04] p-6 text-center backdrop-blur-md sm:p-10">
            <span
              aria-hidden="true"
              className="mx-auto grid size-20 place-items-center overflow-hidden rounded-full border border-white/10 bg-white/[0.06] text-2xl font-semibold text-white/80"
            >
              {member.avatar ? (
                <img alt="" className="size-full object-cover" src={member.avatar} />
              ) : (
                member.name.charAt(0)
              )}
            </span>

            <p className="mt-6 text-sm font-medium tracking-[0.2em] text-white/55 uppercase">Haru Team</p>

            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-6xl">{member.name}</h1>

            <p className="mt-3 inline-flex items-center gap-1.5 text-base text-white/60">
              {isLeader(member) && <Crown aria-hidden="true" className="text-violet-300" size={14} />}
              {member.role}
            </p>

            <p className="mx-auto mt-6 max-w-lg text-base leading-7 text-white/70 sm:text-lg">{member.bio}</p>

            {member.facts && member.facts.length > 0 && (
              <dl className="mt-8 grid gap-3 text-left sm:grid-cols-2">
                {member.facts.map((fact) => (
                  <div
                    className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3"
                    key={fact.label}
                  >
                    <dt className="text-[11px] font-medium tracking-[0.14em] text-white/45 uppercase">
                      {fact.label}
                    </dt>
                    <dd className="mt-1 text-sm text-white/80">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            )}

            {member.socials.length > 0 && (
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                {member.socials.map((social) => (
                  <a
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-5 py-2.5 text-sm text-white/75 transition-colors duration-200 hover:border-white/30 hover:bg-white/10 hover:text-white focus-visible:border-white/40 focus-visible:text-white"
                    href={social.url}
                    key={social.name}
                    rel="noreferrer"
                    target="_blank"
                  >
                    {social.name} <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            )}
          </article>
        </div>
      </section>
    </PageShell>
  )
}

export function MemberProfilePage({ member }: Props) {
  if (member.slug === 'felzeth') {
    return <FelzethProfile />
  }

  if (member.slug === 'rek') {
    return <RekProfile />
  }

  return <DefaultProfile member={member} />
}
