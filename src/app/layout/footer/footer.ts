import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  template: `
    <footer class="border-t border-border/70">
      <div
        class="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-8 lg:px-8 text-sm text-muted-foreground sm:flex-row sm:justify-between"
      >
        <p>Victor Fogaça</p>
        <p i18n="@@footer.builtWith">Built with Angular and Tailwind CSS.</p>
      </div>
    </footer>
  `,
})
export class Footer {}
