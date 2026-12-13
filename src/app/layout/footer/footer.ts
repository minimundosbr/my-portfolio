import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONTACT_URLS, NAV_LINKS, SOURCE_URL } from '../site-links';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  template: `
    <footer class="border-t border-border bg-card/60">
      <div class="gutter grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] lg:py-20">
        <div>
          <p class="font-display text-2xl font-extrabold text-foreground">Victor Fogaça</p>
          <p
            class="mt-3 max-w-md text-lg leading-relaxed text-muted-foreground"
            i18n="@@footer.tagline"
          >
            Full-stack developer working with embedded systems, back-end and web interfaces.
          </p>
        </div>

        <nav aria-labelledby="footer-nav-title">
          <h2
            id="footer-nav-title"
            class="text-lg font-extrabold text-foreground"
            i18n="@@footer.navTitle"
          >
            Browse
          </h2>
          <ul class="mt-3 text-lg text-muted-foreground">
            @for (link of navLinks; track link.fragment) {
              <li>
                <a routerLink="/" [fragment]="link.fragment" [class]="linkClass">{{
                  link.label
                }}</a>
              </li>
            }
          </ul>
        </nav>

        <div>
          <h2 class="text-lg font-extrabold text-foreground" i18n="@@footer.contactTitle">
            Contact
          </h2>
          <ul class="mt-3 text-lg text-muted-foreground">
            <li><a [href]="contact.email" [class]="linkClass">Email</a></li>
            <li><a [href]="contact.github" [class]="linkClass">GitHub</a></li>
            <li><a [href]="contact.linkedin" [class]="linkClass">LinkedIn</a></li>
            <li><a [href]="contact.x" [class]="linkClass">X</a></li>
            <li><a [href]="contact.instagram" [class]="linkClass">Instagram</a></li>
          </ul>
        </div>

        <div>
          <h2 class="text-lg font-extrabold text-foreground" i18n="@@footer.locationTitle">
            Location
          </h2>
          <p class="mt-5 text-lg text-muted-foreground" i18n="@@footer.location">
            Sorocaba, SP, Brazil
          </p>
          <p class="mt-3 text-lg text-muted-foreground" i18n="@@footer.remote">
            Open to remote work worldwide
          </p>
        </div>
      </div>

      <div
        class="gutter flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-border py-6 text-base text-muted-foreground"
      >
        <p i18n="@@footer.builtWith">Built with Angular and Tailwind CSS.</p>
        <ul class="flex flex-wrap gap-x-6">
          <li>
            <a [href]="sourceUrl" [class]="linkClass" i18n="@@footer.source">Source code</a>
          </li>
          <li>
            <a routerLink="/" fragment="main" [class]="linkClass" i18n="@@footer.backToTop"
              >Back to top</a
            >
          </li>
        </ul>
      </div>
    </footer>
  `,
})
export class Footer {
  protected readonly navLinks = NAV_LINKS;
  protected readonly contact = CONTACT_URLS;
  protected readonly sourceUrl = SOURCE_URL;

  protected readonly linkClass =
    'approach -mx-3 inline-flex min-h-11 items-center rounded-full px-3 font-semibold transition-colors duration-200 hover:text-foreground';
}
