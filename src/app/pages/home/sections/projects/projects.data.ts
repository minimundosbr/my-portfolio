export interface Project {
    name: string;
    description: string;
    stack: readonly string[];
    repoUrl: string;
}

export const PROJECTS: readonly Project[] = [
    {
        name: 'Portfolio',
        description: $localize`:@@projects.portfolio.description:This site. Angular with signals, zoneless, static prerender, i18n and tailwindcss`,
        stack: ['Angular', 'TypeScript', 'TailwindCSS'],
        repoUrl: 'https://github.com/minimundosbr/my-portfolio'
    },
    {
        name: 'Project 2',
        description: $localize`:@@projects.project2.description:Description for project 2`,
        stack: ['Angular', 'TypeScript'],
        repoUrl: 'https://github.com/minimundosbr/project2'
    }
];