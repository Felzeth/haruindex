export type Project = {
  name: string
  url: string
  description: string
}

export const projects: Project[] = [
  {
    name: 'Hydrax Tools',
    url: 'https://github.com/Felzeth/hydrax-tools',
    description: 'A collection of tools for working with Hydrax.',
  },
  {
    name: 'CR-DL',
    url: 'https://github.com/Felzeth/crunchyroll-downloader',
    description: "A fork of Cutetenshii's project, with more features.",
  },
  {
    name: 'web index',
    url: 'https://github.com/Felzeth/haruindex',
    description: 'The name says it.',
  },
  {
    name: 'anihook',
    url: 'https://github.com/Felzeth/anihook',
    description: 'Tools that auto-announce new anime releases.',
  },
  {
    name: 'animexstream',
    url: 'https://team.kura-project.com/projects/animexstream',
    description: 'A simple anime streaming website.',
  },
]
