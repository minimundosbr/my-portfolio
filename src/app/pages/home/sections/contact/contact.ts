import { Component } from '@angular/core';
import { CONTACT_URLS } from '../../../../layout/site-links';

@Component({
  selector: 'app-contact',
  template: `
    <section id="contact" aria-labelledby="contact-title" class="gutter py-24 lg:py-32">
      <div
        class="reveal flex flex-col gap-10 rounded-3xl border border-border bg-card/70 px-6 py-12 sm:px-12 sm:py-16 xl:flex-row xl:items-center xl:justify-between xl:gap-16 xl:p-20"
        data-card
      >
        <div>
          <h2
            id="contact-title"
            class="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl xl:text-6xl"
            i18n="@@contact.title"
          >
            Let's talk
          </h2>
          <p
            class="mt-6 max-w-[60ch] text-xl leading-relaxed text-muted-foreground"
            i18n="@@contact.body"
          >
            I'm open to new opportunities and always happy to talk about embedded systems, back-end
            and web development. Reach me on any of these channels.
          </p>
        </div>
        <ul class="flex shrink-0 flex-wrap gap-5 xl:max-w-lg xl:justify-end text-lg font-bold">
          <li>
            <a
              [href]="urls.email"
              class="approach inline-flex min-h-14 items-center gap-3 rounded-full bg-accent px-8 text-on-accent shadow-sm"
            >
              <svg
                class="size-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              Email
            </a>
          </li>
          <li>
            <a
              [href]="urls.github"
              class="approach inline-flex min-h-14 items-center gap-3 rounded-full border border-border px-8 text-foreground transition-colors duration-200 hover:text-accent"
            >
              <svg class="size-5" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path
                  d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z"
                />
              </svg>
              GitHub
            </a>
          </li>
          <li>
            <a
              [href]="urls.linkedin"
              class="approach inline-flex min-h-14 items-center gap-3 rounded-full border border-border px-8 text-foreground transition-colors duration-200 hover:text-accent"
            >
              <svg class="size-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path
                  d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"
                />
              </svg>
              LinkedIn
            </a>
          </li>
          <li>
            <a
              [href]="urls.x"
              class="approach inline-flex min-h-14 items-center gap-3 rounded-full border border-border px-8 text-foreground transition-colors duration-200 hover:text-accent"
            >
              <svg class="size-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path
                  d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"
                />
              </svg>
              X
            </a>
          </li>
          <li>
            <a
              [href]="urls.instagram"
              class="approach inline-flex min-h-14 items-center gap-3 rounded-full border border-border px-8 text-foreground transition-colors duration-200 hover:text-accent"
            >
              <svg
                class="size-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <path d="M17.5 6.5h.01" />
              </svg>
              Instagram
            </a>
          </li>
        </ul>
      </div>
    </section>
  `,
})
export class Contact {
  protected readonly urls = CONTACT_URLS;
}
