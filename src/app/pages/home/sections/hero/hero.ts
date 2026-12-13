import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-hero',
  imports: [RouterLink],
  template: `
    <section
      aria-labelledby="hero-title"
      class="gutter grid items-center gap-16 pt-20 pb-24 sm:pt-28 lg:min-h-[calc(100dvh-5rem)] lg:py-16 xl:grid-cols-[1.1fr_1fr] 2xl:gap-24"
    >
      <div>
        <p
          class="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-4 py-1.5 text-base font-semibold text-muted-foreground"
        >
          <span class="size-2 rounded-full bg-emerald-500" aria-hidden="true"></span>
          <span i18n="@@home.status">Open to new opportunities</span>
        </p>

        <p class="mt-8 text-2xl font-bold text-accent" i18n="@@home.greeting">Hi, I'm</p>
        <h1
          id="hero-title"
          class="mt-2 text-6xl font-black tracking-tight text-foreground sm:text-7xl lg:text-8xl 2xl:text-9xl"
        >
          Victor Fogaça
        </h1>
        <p
          class="mt-6 max-w-[60ch] text-xl leading-relaxed text-muted-foreground 2xl:text-2xl"
          i18n="@@home.description"
        >
          Full-stack developer, working mainly with C, C++ and Go for embedded systems and low-level
          programming, and building web interfaces with Angular, TypeScript and JS.
        </p>

        <div class="mt-10 flex flex-wrap gap-4">
          <a
            routerLink="/"
            fragment="projects"
            class="approach inline-flex min-h-14 items-center rounded-full bg-accent px-8 text-lg font-bold text-on-accent shadow-sm"
            i18n="@@home.ctaProjects"
          >
            See my projects
          </a>
          <a
            routerLink="/"
            fragment="contact"
            class="approach inline-flex min-h-14 items-center rounded-full border border-border bg-card/70 px-8 text-lg font-bold text-foreground transition-colors duration-200 hover:text-accent"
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
        data-card
      >
        <div class="flex items-center gap-2 border-b border-border px-4 py-3">
          <span class="size-3 rounded-full bg-red-400"></span>
          <span class="size-3 rounded-full bg-amber-400"></span>
          <span class="size-3 rounded-full bg-emerald-400"></span>
          <span class="ml-3 font-mono text-xs text-muted-foreground">victor.go</span>
        </div>
        <pre
          class="p-6 font-mono text-[13px] leading-8 2xl:text-base 2xl:leading-10 text-foreground"
        ><code><span class="text-accent">var</span> victor = Developer&#123;
  Focus:     []<span class="text-accent">string</span>&#123;<span class="text-accent-2">"embedded"</span>, <span class="text-accent-2">"low-level"</span>, <span class="text-accent-2">"web"</span>&#125;,
  Languages: []<span class="text-accent">string</span>&#123;<span class="text-accent-2">"C"</span>, <span class="text-accent-2">"C++"</span>, <span class="text-accent-2">"Go"</span>, <span class="text-accent-2">"TypeScript"</span>&#125;,
  Location:  <span class="text-accent-2">"Sorocaba, SP"</span>,
  Remote:    <span class="text-accent">true</span>,
&#125;</code></pre>
      </div>
    </section>
  `,
})
export class Hero {}
