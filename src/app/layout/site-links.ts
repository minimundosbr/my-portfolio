/** Links shared by the header, the footer and the contact section. */
export const NAV_LINKS = [
  { fragment: 'about', label: $localize`:@@nav.about:About me` },
  { fragment: 'experience', label: $localize`:@@nav.experience:Experience` },
  { fragment: 'projects', label: $localize`:@@nav.projects:Projects` },
  { fragment: 'contact', label: $localize`:@@nav.contact:Contact me` },
] as const;

export const CONTACT_URLS = {
  email: 'mailto:v.fogacadev@proton.me',
  github: 'https://github.com/minimundosbr',
  linkedin: 'https://www.linkedin.com/in/victor-hugo-araujo-fogaca/',
  x: 'https://x.com/minimundos_dev',
  instagram: 'https://www.instagram.com/minimundos.dev/',
} as const;

export const SOURCE_URL = 'https://github.com/minimundosbr/my-portfolio';
