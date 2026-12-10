import { Component, LOCALE_ID, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  template: `
    <header class="sticky top-0 z-40 border-b border-border/70 bg-background/75 backdrop-blur-md">
      <div
        class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-3 lg:px-8"
      >
        <a routerLink="/" class="font-display text-lg font-semibold tracking-tight text-foreground">
          Victor Fogaça
        </a>

        <nav
          class="w-full max-md:order-last md:w-auto"
          aria-label="Main"
          i18n-aria-label="@@nav.label"
        >
          <ul class="-mx-3 flex flex-wrap text-sm text-muted-foreground md:mx-0">
            @for (link of links; track link.fragment) {
              <li>
                <a
                  routerLink="/"
                  [fragment]="link.fragment"
                  class="inline-flex min-h-11 items-center px-3 whitespace-nowrap transition-colors duration-200 hover:text-foreground"
                >
                  {{ link.label }}
                </a>
              </li>
            }
          </ul>
        </nav>

        <a
          [href]="otherLanguage.href"
          [attr.hreflang]="otherLanguage.code"
          [attr.lang]="otherLanguage.code"
          class="inline-flex min-h-11 items-center rounded-full border border-border px-4 text-sm font-medium text-foreground transition-colors duration-200 hover:border-accent hover:text-accent"
        >
          {{ otherLanguage.label }}
        </a>
      </div>
    </header>
  `,
})
export class Header {
  private readonly locale = inject(LOCALE_ID);

  protected readonly links = [
    { fragment: 'about', label: $localize`:@@nav.about:About me` },
    { fragment: 'experience', label: $localize`:@@nav.experience:Experience` },
    { fragment: 'projects', label: $localize`:@@nav.projects:Projects` },
    { fragment: 'contact', label: $localize`:@@nav.contact:Contact me` },
  ] as const;

  protected readonly otherLanguage = this.locale.startsWith('pt')
    ? { code: 'en', label: 'English', href: '/en/' }
    : { code: 'pt', label: 'Português', href: '/pt/' };
}
