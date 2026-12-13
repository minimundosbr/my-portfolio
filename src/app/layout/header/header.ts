import { Component, LOCALE_ID, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NAV_LINKS } from '../site-links';
import { ThemeToggle } from '../theme-toggle/theme-toggle';

@Component({
  selector: 'app-header',
  imports: [RouterLink, ThemeToggle],
  template: `
    <header class="sticky top-0 z-40 border-b border-border/70 bg-background/75 backdrop-blur-md">
      <div
        class="gutter flex flex-wrap items-center justify-between gap-x-8 gap-y-1 py-3 lg:flex-nowrap lg:py-4"
      >
        <a
          routerLink="/"
          class="font-display text-2xl font-extrabold tracking-tight whitespace-nowrap text-foreground xl:text-3xl"
        >
          Victor Fogaça
        </a>

        <nav
          class="w-full max-lg:order-last lg:w-auto lg:flex-1"
          aria-label="Main"
          i18n-aria-label="@@nav.label"
        >
          <ul
            class="flex flex-wrap justify-between text-base font-bold text-muted-foreground sm:text-lg lg:justify-evenly xl:text-xl"
          >
            @for (link of links; track link.fragment) {
              <li>
                <a
                  routerLink="/"
                  [fragment]="link.fragment"
                  class="inline-flex min-h-11 items-center px-1 whitespace-nowrap sm:px-3 transition-colors duration-200 hover:text-foreground"
                >
                  {{ link.label }}
                </a>
              </li>
            }
          </ul>
        </nav>

        <div class="flex items-center gap-2">
          <app-theme-toggle />
          <a
            [href]="otherLanguage.href"
            [attr.hreflang]="otherLanguage.code"
            [attr.lang]="otherLanguage.code"
            class="inline-flex min-h-11 items-center rounded-full border border-border px-5 text-base font-bold text-foreground lg:text-lg transition-colors duration-200 hover:border-accent hover:text-accent"
          >
            {{ otherLanguage.label }}
          </a>
        </div>
      </div>
    </header>
  `,
})
export class Header {
  private readonly locale = inject(LOCALE_ID);

  protected readonly links = NAV_LINKS;

  protected readonly otherLanguage = this.locale.startsWith('pt')
    ? { code: 'en', label: 'English', href: '/en/' }
    : { code: 'pt', label: 'Português', href: '/pt/' };
}
