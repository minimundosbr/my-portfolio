import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  template: `
    <footer class="border-t border-slate-200">
      <div class="mx-auto flex max-w-5xl flex-col gap-2 px-6 py-8 text-sm text-slate-600 sm:flex-row sm:justify-between">
        <p>Victor Fogaça</p>
        <p i18n="@@footer.builtWith">Built with Angular and Tailwind CSS.</p>
      </div>
    </footer>
  `,
})
export class Footer {}