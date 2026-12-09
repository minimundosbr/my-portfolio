import { Component } from '@angular/core';
import { EXPERIENCES } from './experience.data';

@Component({
  selector: 'app-experience',
  template: `
    <section id="experience" aria-labelledby="experience-heading" class="mx-auto max-w-5xl px-6 py-24">
      <h2 id="experience-heading" class="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl" i18n="@@experience.heading">
        Experience
      </h2>
      <div class="mt-8 rounded-lg border border-slate-200 p-6 sm:p-8">
        <ol class="relative border-l border-slate-200">
          @for(exp of experiences; track $index) {
            <li class="relative pb-10 pl-6 last:pb-0">
              <span class="absolute -left-1.5 top-1.5 size-3 rounded-full bg-indigo-700" aria-hidden="true"> </span>
                <p class="text-sm text-slate-500">{{ exp.period }}</p>
                <h3 class="mt-1 text-lg font-semibold text-slate-900">{{ exp.role }}</h3>
                <p class="text-sm font-medium text-slate-700">{{ exp.company }}</p>
                <p class="mt-2 text-sm text-slate-700">{{ exp.description }}</p>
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
