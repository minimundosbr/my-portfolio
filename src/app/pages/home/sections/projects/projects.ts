import { Component } from '@angular/core';
import { PROJECTS, ProjectStatus } from './projects.data';

@Component({
  selector: 'app-projects',
  template: `
    <section
      id="projects"
      aria-labelledby="projects-title"
      class="border-y border-border/60 bg-card/50"
    >
      <div class="gutter py-24 lg:py-32">
        <h2
          id="projects-title"
          class="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl xl:text-6xl"
          i18n="@@projects.title"
        >
          Projects
        </h2>
        <ul class="mt-12 grid gap-8 md:grid-cols-2 xl:grid-cols-3 xl:gap-10">
          @for (project of projects; track project.name) {
            <li
              class="reveal approach flex flex-col rounded-3xl border border-border bg-card/70 p-8 md:max-xl:last:odd:col-span-2 xl:p-10 xl:nth-2:col-span-2"
            >
              <div class="flex flex-wrap items-center gap-x-3 gap-y-2">
                <h3 class="text-2xl font-extrabold text-foreground xl:text-3xl">
                  {{ project.name }}
                </h3>
                @if (project.status; as status) {
                  <span
                    class="rounded-full border border-border px-4 py-1 text-base font-semibold text-muted-foreground"
                    >{{ statusLabels[status] }}</span
                  >
                }
                @if (!project.repoUrl) {
                  <span
                    class="rounded-full border border-border px-4 py-1 text-base font-semibold text-muted-foreground"
                    i18n="@@projects.privateCode"
                    >Private code</span
                  >
                }
              </div>
              <p class="mt-4 flex-1 text-lg leading-relaxed text-muted-foreground">
                {{ project.description }}
              </p>
              @if (project.stack.length) {
                <ul
                  class="mt-6 flex flex-wrap gap-2"
                  aria-label="Tech stack"
                  i18n-aria-label="@@projects.stack"
                >
                  @for (tech of project.stack; track tech) {
                    <li
                      class="rounded-full bg-accent-soft px-4 py-1.5 text-base font-bold text-accent"
                    >
                      {{ tech }}
                    </li>
                  }
                </ul>
              }
              @if (project.repoUrl ?? project.siteUrl; as href) {
                <a
                  [href]="href"
                  class="approach group mt-6 inline-flex min-h-12 items-center gap-2 self-start rounded-full border border-border px-6 text-lg font-bold text-accent"
                >
                  @if (project.repoUrl) {
                    <span i18n="@@projects.repoLink">View repository</span>
                  } @else {
                    <span i18n="@@projects.siteLink">Visit website</span>
                  }
                  <span class="sr-only">{{ project.name }}</span>
                  <svg
                    class="size-5 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M7 7h10v10" />
                    <path d="M7 17 17 7" />
                  </svg>
                </a>
              }
            </li>
          }
        </ul>
      </div>
    </section>
  `,
})
export class Projects {
  protected readonly projects = PROJECTS;

  protected readonly statusLabels: Record<ProjectStatus, string> = {
    finished: $localize`:@@projects.status.finished:Finished`,
    wip: $localize`:@@projects.status.wip:In progress`,
  };
}
