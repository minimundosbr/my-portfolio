export type ProjectStatus = 'finished' | 'wip';

export interface Project {
  name: string;
  description: string;
  stack: readonly string[];
  status?: ProjectStatus;
  /** Omit when the source code is private. */
  repoUrl?: string;
  /** Live site, linked when there is no public repository. */
  siteUrl?: string;
}

export const PROJECTS: readonly Project[] = [
  {
    name: 'Portfolio',
    description: $localize`:@@projects.portfolio.description:This site. Angular with signals, zoneless, static prerender, i18n and tailwindcss`,
    stack: ['Angular', 'TypeScript', 'TailwindCSS'],
    repoUrl: 'https://github.com/minimundosbr/my-portfolio',
  },
  {
    name: 'animeGo-cli',
    description: $localize`:@@projects.animego.description:Terminal app to search for anime, watch episodes in an external player (mpv) and sync progress with AniList. Built with Clean Architecture; the domain layer is done and the use cases are in progress.`,
    stack: ['Go'],
    status: 'wip',
    repoUrl: 'https://github.com/minimundosbr/animeGo-cli',
  },
  {
    name: 'osu! Map Collections',
    description: $localize`:@@projects.osuCollections.description:Website for sharing osu! map collections and tournament pools, merging them with your own collection.db and downloading the missing maps. I work on it as a developer: I refactor, organize and simplify the codebase so new contributors can read it easily, and I add features where I see an opportunity.`,
    stack: ['JavaScript', 'HTML', 'CSS'],
    siteUrl: 'https://osu-map-collections.vercel.app/',
  },
  {
    name: 'osu-treino',
    description: $localize`:@@projects.osuTreino.description:Project in its early stages that aims to guide osu! players in practicing and improving at the game.`,
    stack: ['Python'],
    status: 'wip',
  },
  {
    name: 'MoreCryptography',
    description: $localize`:@@projects.moreCryptography.description:Cryptography study project: a Caesar cipher and a simplified, AES-inspired block cipher with encryption and decryption, written without external libraries.`,
    stack: ['Python'],
    status: 'finished',
    repoUrl: 'https://github.com/minimundosbr/MoreCryptography',
  },
];
