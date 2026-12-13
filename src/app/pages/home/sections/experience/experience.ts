import { Component } from '@angular/core';
import { EXPERIENCES } from './experience.data';

@Component({
  selector: 'app-experience',
  template: `
    <section
      id="experience"
      aria-labelledby="experience-heading"
      class="gutter grid gap-12 py-24 lg:grid-cols-[1fr_3fr] lg:items-start lg:py-32 2xl:grid-cols-[1fr_4fr]"
    >
      <h2
        id="experience-heading"
        class="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:sticky lg:top-28 lg:text-4xl xl:text-5xl 2xl:text-6xl"
        i18n="@@experience.heading"
      >
        Experience
      </h2>
      <div class="reveal rounded-3xl border border-border bg-card/70 p-6 sm:p-10 xl:p-14" data-card>
        <ol class="relative border-l border-border">
          @for (exp of experiences; track $index) {
            <li class="relative pb-16 pl-8 last:pb-0 sm:pl-12">
              <span
                class="absolute top-1.5 -left-2 size-4 rounded-full border-2 border-card bg-accent ring-2 ring-accent"
                aria-hidden="true"
              ></span>
              <p class="text-lg font-bold text-accent">{{ exp.period }}</p>
              <h3 class="mt-2 text-2xl font-extrabold text-foreground xl:text-3xl">
                {{ exp.role }}
              </h3>
              <p class="mt-1 text-xl font-semibold text-muted-foreground">{{ exp.company }}</p>
              <p
                class="mt-4 max-w-[90ch] text-lg leading-relaxed xl:text-xl xl:leading-relaxed text-muted-foreground"
              >
                {{ exp.description }}
              </p>
              @if (exp.highlights; as highlights) {
                <ul
                  class="mt-6 grid list-disc gap-x-14 gap-y-4 pl-5 text-lg leading-relaxed xl:grid-cols-2 text-muted-foreground marker:text-accent"
                >
                  @for (item of highlights; track item.label) {
                    <li>
                      <strong class="font-semibold text-foreground">{{ item.label }}:</strong>
                      {{ item.text }}
                    </li>
                  }
                </ul>
              }
            </li>
          }
        </ol>
      </div>
    </section>
  `,
})
export class Experience {
  protected readonly experiences = EXPERIENCES;
}
