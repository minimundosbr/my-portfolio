# Portfólio de Victor Fogaça

🇺🇸 [English](README.md) | 🇧🇷 Português

Meu site pessoal: quem eu sou, onde trabalhei, o que já construí e como falar comigo. É um site estático em Angular, em inglês e português, com visual inspirado no jogo de ritmo osu!.

**Site no ar:** <https://portfolio-minimundos.vercel.app>

![Página inicial no modo escuro](docs/preview.png)

## Funcionalidades

- **Dois idiomas:** cada um é gerado como uma página estática própria (`/en/` e `/pt/`). Na Vercel, `/` redireciona conforme o idioma do navegador.
- **Modo claro e escuro:** segue o sistema na primeira visita e depois lembra a escolha do visitante.
- **Detalhes no estilo osu!:** rastro do cursor, hit circles que aparecem perto do mouse e podem ser clicados, e approach rings nos cards e botões.
- **Menos movimento:** as animações são desligadas para quem pede menos movimento no sistema, e os efeitos do mouse também ficam desligados em telas de toque.

## Tecnologias

- [Angular 22](https://angular.dev): signals, zoneless, prerender estático e i18n nativo
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS 4](https://tailwindcss.com)
- [Vitest](https://vitest.dev) para os testes unitários
- [Vercel](https://vercel.com) para a hospedagem

## Como rodar

Você precisa do Node.js 26 (veja o [.nvmrc](.nvmrc)). O Angular CLI também aceita as versões 22.22.3+ e 24.15+.

```bash
git clone https://github.com/minimundosbr/my-portfolio.git
cd my-portfolio
npm ci
npm start
```

Depois, abra <http://localhost:4200>.

| Comando                           | O que faz                                                       |
| --------------------------------- | --------------------------------------------------------------- |
| `npm start`                       | Servidor de desenvolvimento em inglês                           |
| `npm start -- --configuration=pt` | Servidor de desenvolvimento em português                        |
| `npm run build`                   | Build de produção dos dois idiomas, em `dist/`                  |
| `npm test`                        | Testes unitários (use `-- --watch=false` para rodar uma vez só) |

O servidor de desenvolvimento roda um idioma por vez, então o botão de idioma só funciona no build de produção.

> **Windows:** se os testes falharem com "Vitest failed to find the runner", o terminal foi aberto com a letra do disco em minúsculo. Rode `cd C:\caminho\para\my-portfolio`, com `C:` maiúsculo, e tente de novo.

## Estrutura do projeto

```
src/
├── app/
│   ├── layout/             # Header, footer, fundo, botão de tema e efeitos do mouse
│   └── pages/home/sections # Apresentação, sobre, experiência, projetos e contato
├── locale/                 # Textos em inglês e português
└── styles.css              # Cores dos dois temas e estilos compartilhados
```

## Como atualizar o conteúdo

| Para mudar       | Edite                                                                           |
| ---------------- | ------------------------------------------------------------------------------- |
| Experiência      | [experience.data.ts](src/app/pages/home/sections/experience/experience.data.ts) |
| Projetos         | [projects.data.ts](src/app/pages/home/sections/projects/projects.data.ts)       |
| Links de contato | [site-links.ts](src/app/layout/site-links.ts)                                   |
| Cores            | [styles.css](src/styles.css)                                                    |

Cada texto tem um id, como `@@about.title`. Ao adicionar ou alterar um deles, atualize o mesmo id em [messages.json](src/locale/messages.json) e [messages.pt.json](src/locale/messages.pt.json). O build avisa quando falta uma tradução em português.

## Publicação

A Vercel publica uma nova versão a cada merge na `main`. O build e o redirecionamento por idioma ficam no [vercel.json](vercel.json).

## Contato

[Email](mailto:v.fogacadev@proton.me) · [LinkedIn](https://www.linkedin.com/in/victor-hugo-araujo-fogaca/) · [X](https://x.com/minimundos_dev) · [Instagram](https://www.instagram.com/minimundos.dev/)

---

Este é um projeto pessoal, sem vínculo com o osu! ou com a ppy Pty Ltd.
