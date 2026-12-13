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
      <div class="mx-auto max-w-6xl px-6 py-20 sm:py-28 lg:px-8">
        <h2
          id="projects-title"
          class="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
          i18n="@@projects.title"
        >
          Projects
        </h2>
        <ul class="mt-10 grid gap-6 sm:grid-cols-2">
          @for (project of projects; track project.name) {
            <li
              class="reveal flex flex-col rounded-2xl border border-border bg-card/70 p-6 transition duration-200 hover:border-accent/60 hover:shadow-lg motion-safe:hover:-translate-y-1 sm:p-8"
            >
              <div class="flex flex-wrap items-center gap-x-3 gap-y-2">
                <h3 class="text-xl font-semibold text-foreground">{{ project.name }}</h3>
                @if (project.status; as status) {
                  <span
                    class="rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground"
                    >{{ statusLabels[status] }}</span
                  >
                }
                @if (!project.repoUrl) {
                  <span
                    class="rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground"
                    i18n="@@projects.privateCode"
                    >Private code</span
                  >
                }
              </div>
              <p class="mt-3 flex-1 leading-relaxed text-muted-foreground">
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
                      class="rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent"
                    >
                      {{ tech }}
                    </li>
                  }
                </ul>
              }
              @if (project.repoUrl ?? project.siteUrl; as href) {
                <a
                  [href]="href"
                  class="group mt-6 inline-flex min-h-11 items-center gap-1.5 self-start text-sm font-semibold text-accent"
                >
                  @if (project.repoUrl) {
                    <span
                      class="underline-offset-4 group-hover:underline"
                      i18n="@@projects.repoLink"
                      >View repository</span
                    >
                  } @else {
                    <span
                      class="underline-offset-4 group-hover:underline"
                      i18n="@@projects.siteLink"
                      >Visit website</span
                    >
                  }
                  <span class="sr-only">{{ project.name }}</span>
                  <svg
                    class="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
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
