import { Component } from '@angular/core';
import { PROJECTS } from './projects.data';

@Component({
  selector: 'app-projects',
  template: ` 
  <section id="projects" aria-labelledby="projects-title" class="mx-auto max-w-5xl px-6 py-24">
    <h2 id="projects-title" class="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl" i18n="@@projects.title">Projects</h2>
    <ul class="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      @for (project of projects; track project.repoUrl) {
        <li class="rounded-lg border border-slate-200 p-6">
          <h3 class="text-xl font-semibold text-slate-900">{{ project.name }}</h3>
          <p class="mt-2 text-sm text-slate-700">{{ project.description }}</p>
          <ul class="mt-2">
            @for (tech of project.stack; track tech) {
              <li class="inline-block mr-2 text-xs text-slate-500">{{ tech }}</li>
            }
          </ul>
          <a href="{{ project.repoUrl }}" class="mt-4 inline-block text-indigo-700 hover:text-slate-700">
            <span i18n="@@projects.repoLink">View Repo</span><span class="sr-only"> {{ project.name }}</span>
          </a>
        </li>
      }
    </ul>
  </section>
  `,
})
export class Projects {
  protected readonly projects = PROJECTS;
}
