# Victor Fogaça's portfolio

🇺🇸 English | 🇧🇷 [Português](README.pt-br.md)

My personal website: who I am, where I have worked, what I have built and how to reach me. It is a static Angular site in English and Portuguese, with a look inspired by the rhythm game osu!.

**Live site:** <https://portfolio-minimundos.vercel.app>

![Home page in dark mode](docs/preview.png)

## Features

- **Two languages:** each one is built as its own static page (`/en/` and `/pt/`). On Vercel, `/` redirects based on the browser language.
- **Light and dark mode:** follows the system on the first visit, then remembers the visitor's choice.
- **osu!-style details:** a cursor trail, hit circles that show up near the mouse and can be clicked, and approach rings on cards and buttons.
- **Reduced motion:** the animations are turned off for visitors who ask their system for less motion, and the mouse effects are also off on touch screens.

## Tech stack

- [Angular 22](https://angular.dev): signals, zoneless, static prerendering and built-in i18n
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS 4](https://tailwindcss.com)
- [Vitest](https://vitest.dev) for unit tests
- [Vercel](https://vercel.com) for hosting

## Running locally

You need Node.js 26 (see [.nvmrc](.nvmrc)). Versions 22.22.3+ and 24.15+ are also supported by the Angular CLI.

```bash
git clone https://github.com/minimundosbr/my-portfolio.git
cd my-portfolio
npm ci
npm start
```

Then open <http://localhost:4200>.

| Command                           | What it does                                         |
| --------------------------------- | ---------------------------------------------------- |
| `npm start`                       | Development server in English                        |
| `npm start -- --configuration=pt` | Development server in Portuguese                     |
| `npm run build`                   | Production build of both languages, in `dist/`       |
| `npm test`                        | Unit tests (add `-- --watch=false` to run them once) |

The development server runs one language at a time, so the language button only works in the production build.

> **Windows:** if the tests fail with "Vitest failed to find the runner", the terminal was opened with a lowercase drive letter. Run `cd C:\path\to\my-portfolio`, with an uppercase `C:`, and try again.

## Project structure

```
src/
├── app/
│   ├── layout/             # Header, footer, background, theme toggle and mouse effects
│   └── pages/home/sections # Hero, about, experience, projects and contact
├── locale/                 # English and Portuguese texts
└── styles.css              # Colors for both themes and shared styles
```

## Updating the content

| To change       | Edit                                                                            |
| --------------- | ------------------------------------------------------------------------------- |
| Work experience | [experience.data.ts](src/app/pages/home/sections/experience/experience.data.ts) |
| Projects        | [projects.data.ts](src/app/pages/home/sections/projects/projects.data.ts)       |
| Contact links   | [site-links.ts](src/app/layout/site-links.ts)                                   |
| Colors          | [styles.css](src/styles.css)                                                    |

Every text has an id, such as `@@about.title`. When you add or change one, update the same id in [messages.json](src/locale/messages.json) and [messages.pt.json](src/locale/messages.pt.json). The build warns when a Portuguese translation is missing.

## Deployment

Vercel publishes a new version on every merge to `main`. The build and the language redirect are set in [vercel.json](vercel.json).

## Contact

[Email](mailto:v.fogacadev@proton.me) · [LinkedIn](https://www.linkedin.com/in/victor-hugo-araujo-fogaca/) · [X](https://x.com/minimundos_dev) · [Instagram](https://www.instagram.com/minimundos.dev/)

---

This is a personal project and is not affiliated with osu! or ppy Pty Ltd.
