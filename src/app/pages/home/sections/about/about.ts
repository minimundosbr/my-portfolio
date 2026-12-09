import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  template: `
  <section id="about" aria-labelledby="about-title" class="mx-auto max-w-5xl px-6 py-24"> 
    <h2 id="about-title" class="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl" i18n="@@about.title">About Me</h2>
    <p class="mt-4 text-lg text-slate-700" i18n="@@about.body">Testing about me.</p>
  </section> `,
})
export class About {}
