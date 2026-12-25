export type MemberSocial = { name: string; url: string }

export type MemberFact = { label: string; value: string }

export type Member = {
  slug: string
  name: string
  role: string
  bio: string
  /** Path to the profile picture in /public/images. If missing, the first letter of the name is shown. */
  avatar?: string
  socials: MemberSocial[]
  /** Optional short facts shown on the default profile page. */
  facts?: MemberFact[]
}

export const members: Member[] = [
  {
    slug: 'felzeth',
    name: 'Felzeth',
    role: 'Founder',
    bio: 'Hello.',
    avatar: '/images/felzeth.jpg',
    socials: [
      { name: 'GitHub', url: 'https://github.com/Felzeth' },
      { name: 'X / Twitter', url: 'https://x.com/Felzeth' },
    ],
  },
  {
    slug: 'rek',
    name: 'Rek',
    role: 'Co-Founder',
    bio: 'Most helpful member in the team',
    avatar: '/images/rekke.jpg',
    socials: [{ name: 'Instagram', url: 'https://www.instagram.com/thndon_jj02/' }],
  },
  {
    slug: 'axon',
    name: 'Axon',
    role: 'Member',
    bio: "I'm Associated in this team.",
    avatar: '/images/axon.jpg',
    socials: [{ name: 'X / Twitter', url: 'https://x.com/Terrenxels' }],
  },
  {
    slug: 'panaz',
    name: 'Panaz',
    role: 'Member',
    bio: 'No Bio yet.',
    socials: [],
  },
  {
    slug: 'satan',
    name: 'Satan',
    role: 'Member',
    bio: 'No Bio yet.',
    socials: [],
  },
  {
    slug: 'kelvorn',
    name: 'Kelvorn',
    role: 'Member',
    bio: 'The world is cruel, but also beautiful.',
    avatar: '/images/kelvorn.jpg',
    socials: [
      { name: 'Website', url: 'https://kelvornyx.github.io/kelvornyx/' },
      { name: 'GitHub', url: 'https://github.com/kelvornyx' },
      { name: 'HXK-subs', url: 'https://hxk-subs.haru.team/' },
    ],
    facts: [
      { label: 'OS', value: 'Windows 11' },
      { label: 'CPU', value: 'Can run things.' },
      { label: 'RAM', value: '16 GB' },
      { label: 'GPU', value: 'Still in good condition.' },
      { label: 'Storage', value: '1 TB' },
    ],
  },
]

const LEADER_ROLES = new Set(['Founder', 'Co-Founder'])

export function isLeader(member: Member) {
  return LEADER_ROLES.has(member.role)
}
