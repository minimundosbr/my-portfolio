import { Component, LOCALE_ID, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  template: `
 <header class="border-b border-slate-200">
      <div class="mx-auto flex max-w-5xl items-center justify-between gap-6 px-6 py-4">
        <a routerLink="/" class="font-semibold text-slate-900">Victor Fogaça</a>

        <nav class="hidden md:block" aria-label="Main" i18n-aria-label="@@nav.label">
          <ul class="flex gap-6 text-sm text-slate-600">
            <li><a routerLink="/" fragment="about" class="hover:text-slate-900" i18n="@@nav.about">About me</a></li>
            <li><a routerLink="/" fragment="experience" class="hover:text-slate-900" i18n="@@nav.experience">Experience</a></li>
            <li><a routerLink="/" fragment="projects" class="hover:text-slate-900" i18n="@@nav.projects">Projects</a></li>
            <li><a routerLink="/" fragment="contact" class="hover:text-slate-900" i18n="@@nav.contact">Contact me</a></li>
          </ul>
        </nav>

        <a
          [href]="otherLanguage.href"
          [attr.hreflang]="otherLanguage.code"
          [attr.lang]="otherLanguage.code"
          class="text-sm font-medium text-indigo-700 hover:underline"
        >
          {{ otherLanguage.label }}
        </a>
      </div>
    </header>
  `,
})

export class Header{
  private readonly locale = inject(LOCALE_ID);

  protected readonly otherLanguage = this.locale.startsWith('pt') 
  ? { code: 'en', label: 'English', href: '/en/' } 
  : { code: 'pt', label: 'Português', href: '/pt/' };
}