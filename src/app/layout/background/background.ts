import { Component } from '@angular/core';

/**
 * Purely decorative backdrop: two blurred glows that drift slowly over a
 * faded dot grid. Hidden from assistive tech and frozen when the visitor
 * prefers reduced motion (see styles.css).
 */
@Component({
  selector: 'app-background',
  host: { 'aria-hidden': 'true', class: 'pointer-events-none fixed inset-0 -z-10 overflow-hidden' },
  template: `
    <div
      class="absolute inset-0 bg-[radial-gradient(var(--color-dot)_1px,transparent_1px)] bg-size-[24px_24px] mask-[radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
    ></div>
    <div
      class="animate-drift absolute -top-40 -left-32 size-[32rem] rounded-full bg-glow-1 blur-3xl"
    ></div>
    <div
      class="animate-drift-slow absolute top-1/3 -right-40 size-[28rem] rounded-full bg-glow-2 blur-3xl"
    ></div>
  `,
})
export class Background {}
