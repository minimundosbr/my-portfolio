import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  template: `
    <section id="about" aria-labelledby="about-title" class="border-y border-border/60 bg-card/50">
      <div class="gutter py-24 lg:py-32">
        <div class="reveal grid gap-12 lg:grid-cols-[1.6fr_1fr] xl:gap-20">
          <div>
            <h2
              id="about-title"
              class="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl xl:text-6xl"
              i18n="@@about.title"
            >
              About me
            </h2>
            <div
              class="mt-8 space-y-6 text-xl leading-relaxed 2xl:text-2xl 2xl:leading-relaxed text-muted-foreground"
            >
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

          <div
            class="space-y-10 self-start rounded-3xl border border-border bg-card/70 p-8 xl:p-10"
            data-card
          >
            <div>
              <h3 class="text-lg font-extrabold text-foreground" i18n="@@about.toolsTitle">
                Main tools
              </h3>
              <ul class="mt-4 flex flex-wrap gap-3">
                @for (tool of mainTools; track tool) {
                  <li class="rounded-full bg-accent-soft px-5 py-2 text-lg font-bold text-accent">
                    {{ tool }}
                  </li>
                }
              </ul>
            </div>
            <div>
              <h3 class="text-lg font-extrabold text-foreground" i18n="@@about.otherToolsTitle">
                Also worked with
              </h3>
              <ul class="mt-4 flex flex-wrap gap-3">
                @for (tool of otherTools; track tool) {
                  <li
                    class="rounded-full border border-border px-5 py-2 text-lg font-semibold text-muted-foreground"
                  >
                    {{ tool }}
                  </li>
                }
              </ul>
            </div>
            <div>
              <h3 class="text-lg font-extrabold text-foreground" i18n="@@about.learningTitle">
                Currently studying
              </h3>
              <p class="mt-4 text-lg leading-relaxed text-muted-foreground" i18n="@@about.learning">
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
