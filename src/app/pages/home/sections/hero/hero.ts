import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  template: ` 
  <section aria-labelledby="hero-title" class="mx-auto max-w-5xl px-6 py-24">
    <p class="text-sm font-medium text-indigo-600" i18n="@@home.greeting"> Hi I'm </p>
    <h1 id="hero-title" class="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl" i18n="@@home.name">Victor Fogaca</h1> 
    <p class="mt-4 text-lg text-slate-700" i18n="@@home.description">Full-stack developer, building fast, accessible, and user-friendly web applications with Angular.</p>
  </section>
  `,
})
export class Hero {}
