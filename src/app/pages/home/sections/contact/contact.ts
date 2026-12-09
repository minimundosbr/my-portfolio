import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  template: `
  <section id="contact" aria-labelledby="contact-title" class="mx-auto max-w-5xl px-6 py-24">
    <h2 id="contact-title" class="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl" i18n="@@contact.title">Contact Me</h2>
    <p class="mt-4 text-lg text-slate-700" i18n="@@contact.body">Open to new opportunities. Reach me out on any of the channels below.</p>
    <ul class="mt-4 flex gap-6 text-sm font-medium">
      <li><a href="mailto:v.fogacadev@proton.me" class="text-indigo-700 hover:text-slate-700">Email</a></li>
      <li><a href="https://github.com/minimundosbr" class="text-indigo-700 hover:text-slate-700">GitHub</a></li>
      <li><a href="https://www.linkedin.com/in/victor-hugo-araujo-fogaca/" class="text-indigo-700 hover:text-slate-700">LinkedIn</a></li>
    </ul>
  </section>
   `,
})
export class Contact {}
