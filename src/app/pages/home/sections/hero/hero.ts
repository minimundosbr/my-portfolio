import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-hero',
  imports: [RouterLink],
  template: `
    <section
      aria-labelledby="hero-title"
      class="mx-auto grid max-w-6xl items-center gap-16 px-6 pt-20 pb-24 sm:pt-28 lg:min-h-[calc(100dvh-5rem)] lg:px-8 lg:py-16 xl:grid-cols-2"
    >
      <div>
        <p
          class="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1 text-sm text-muted-foreground"
        >
          <span class="size-2 rounded-full bg-emerald-500" aria-hidden="true"></span>
          <span i18n="@@home.status">Open to new opportunities</span>
        </p>

        <p class="mt-8 text-lg font-medium text-accent" i18n="@@home.greeting">Hi, I'm</p>
        <h1
          id="hero-title"
          class="mt-2 text-5xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl"
        >
          Victor Fogaça
        </h1>
        <p
          class="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl"
          i18n="@@home.description"
        >
          Full-stack developer, working mainly with C, C++ and Go for embedded systems and low-level
          programming, and building web interfaces with Angular, TypeScript and JS.
        </p>

        <div class="mt-10 flex flex-wrap gap-4">
          <a
            routerLink="/"
            fragment="projects"
            class="inline-flex min-h-11 items-center rounded-full bg-accent px-6 text-sm font-semibold text-on-accent shadow-sm transition duration-200 hover:opacity-90"
            i18n="@@home.ctaProjects"
          >
            See my projects
          </a>
          <a
            routerLink="/"
            fragment="contact"
            class="inline-flex min-h-11 items-center rounded-full border border-border bg-card/70 px-6 text-sm font-semibold text-foreground transition-colors duration-200 hover:border-accent hover:text-accent"
            i18n="@@home.ctaContact"
          >
            Get in touch
          </a>
        </div>
      </div>

      <!-- Decorative: repeats facts already in the text, so it is hidden from assistive tech. -->
      <div
        class="hidden overflow-hidden rounded-2xl border border-border bg-card/80 shadow-xl shadow-glow-1 xl:block"
        aria-hidden="true"
      >
        <div class="flex items-center gap-2 border-b border-border px-4 py-3">
          <span class="size-3 rounded-full bg-red-400"></span>
          <span class="size-3 rounded-full bg-amber-400"></span>
          <span class="size-3 rounded-full bg-emerald-400"></span>
          <span class="ml-3 font-mono text-xs text-muted-foreground">victor.go</span>
        </div>
        <pre
          class="p-6 font-mono text-[13px] leading-7 text-foreground"
        ><code><span class="text-accent">var</span> victor = Developer&#123;
  Focus:     []<span class="text-accent">string</span>&#123;<span class="text-emerald-700 dark:text-emerald-300">"embedded"</span>, <span class="text-emerald-700 dark:text-emerald-300">"low-level"</span>, <span class="text-emerald-700 dark:text-emerald-300">"web"</span>&#125;,
  Languages: []<span class="text-accent">string</span>&#123;<span class="text-emerald-700 dark:text-emerald-300">"C"</span>, <span class="text-emerald-700 dark:text-emerald-300">"C++"</span>, <span class="text-emerald-700 dark:text-emerald-300">"Go"</span>, <span class="text-emerald-700 dark:text-emerald-300">"TypeScript"</span>&#125;,
  Location:  <span class="text-emerald-700 dark:text-emerald-300">"Sorocaba, SP"</span>,
  Remote:    <span class="text-accent">true</span>,
&#125;</code></pre>
      </div>
    </section>
  `,
})
export class Hero {}
