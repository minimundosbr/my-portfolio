import { Component } from '@angular/core';
import { EXPERIENCES } from './experience.data';

@Component({
  selector: 'app-experience',
  template: `
    <section
      id="experience"
      aria-labelledby="experience-heading"
      class="mx-auto grid max-w-6xl gap-10 px-6 py-20 sm:py-28 lg:grid-cols-[1fr_2.5fr] lg:items-start lg:px-8"
    >
      <h2
        id="experience-heading"
        class="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:sticky lg:top-28"
        i18n="@@experience.heading"
      >
        Experience
      </h2>
      <div class="reveal rounded-2xl border border-border bg-card/70 p-6 sm:p-10">
        <ol class="relative border-l border-border">
          @for (exp of experiences; track $index) {
            <li class="relative pb-12 pl-8 last:pb-0">
              <span
                class="absolute top-1.5 -left-1.5 size-3 rounded-full bg-accent ring-4 ring-card"
                aria-hidden="true"
              ></span>
              <p class="text-sm font-medium text-accent">{{ exp.period }}</p>
              <h3 class="mt-2 text-xl font-semibold text-foreground">{{ exp.role }}</h3>
              <p class="mt-1 text-base font-medium text-muted-foreground">{{ exp.company }}</p>
              <p class="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
                {{ exp.description }}
              </p>
              @if (exp.highlights; as highlights) {
                <ul
                  class="mt-4 max-w-2xl list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground marker:text-accent"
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
