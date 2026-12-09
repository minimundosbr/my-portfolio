export interface Experience {
    role: string;
    company: string;
    period: string;
    description: string;
}

export const EXPERIENCES: readonly Experience[] = [
    {
        role: $localize`:@@experience.role1:Testing role 1`,
        company: $localize`:@@experience.company1:Company 1`,
        period: $localize`:@@experience.period1:Jan 2020 - Present`,
        description: $localize`:@@experience.description1:Testing experience section`
    },
    {
        role: $localize`:@@experience.role2:Testing role 2`,
        company: $localize`:@@experience.company2:Company 2`,
        period: $localize`:@@experience.period2:Feb 2018 - Dec 2019`,
        description: $localize`:@@experience.description2:Testing experience section`
    }
];