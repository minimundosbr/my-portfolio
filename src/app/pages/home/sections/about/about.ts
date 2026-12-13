import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  template: `
    <section id="about" aria-labelledby="about-title" class="border-y border-border/60 bg-card/50">
      <div class="mx-auto max-w-6xl px-6 py-20 sm:py-28 lg:px-8">
        <div class="reveal grid gap-10 md:grid-cols-[2fr_1fr]">
          <div>
            <h2
              id="about-title"
              class="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
              i18n="@@about.title"
            >
              About me
            </h2>
            <div class="mt-6 space-y-4 text-lg leading-relaxed text-muted-foreground">
              <p i18n="@@about.body">
                I'm a software developer focused on embedded systems and low-level programming,
                working mainly with C, C++ and Go, and building web interfaces with Angular and
                TypeScript. I also have a background in Java, Python for automation and R for data
                analysis.
              </p>
              <p i18n="@@about.availability">
                I'm open to remote opportunities worldwide (no relocation required) and to on-site
                work in Sorocaba, SP, Brazil.
              </p>
              <p i18n="@@about.cta">
                If you're looking for a developer for an open-source project or a professional role,
                or have an idea that needs to become real, get in touch.
              </p>
            </div>
          </div>

          <div class="space-y-6 self-start rounded-2xl border border-border bg-card/70 p-6">
            <div>
              <h3
                class="text-sm font-semibold tracking-wide text-foreground uppercase"
                i18n="@@about.toolsTitle"
              >
                Main tools
              </h3>
              <ul class="mt-4 flex flex-wrap gap-2">
                @for (tool of mainTools; track tool) {
                  <li class="rounded-full bg-accent-soft px-3 py-1 text-sm font-medium text-accent">
                    {{ tool }}
                  </li>
                }
              </ul>
            </div>
            <div>
              <h3
                class="text-sm font-semibold tracking-wide text-foreground uppercase"
                i18n="@@about.otherToolsTitle"
              >
                Also worked with
              </h3>
              <ul class="mt-4 flex flex-wrap gap-2">
                @for (tool of otherTools; track tool) {
                  <li
                    class="rounded-full border border-border px-3 py-1 text-sm font-medium text-muted-foreground"
                  >
                    {{ tool }}
                  </li>
                }
              </ul>
            </div>
            <div>
              <h3
                class="text-sm font-semibold tracking-wide text-foreground uppercase"
                i18n="@@about.learningTitle"
              >
                Currently studying
              </h3>
              <p class="mt-4 text-sm leading-relaxed text-muted-foreground" i18n="@@about.learning">
                CS50x 2026, Harvard's introduction to computer science
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class About {
  protected readonly mainTools = ['C', 'C++', 'Go', 'Angular', 'TypeScript'] as const;
  protected readonly otherTools = ['Java', 'Python', 'R'] as const;
}
