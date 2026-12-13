import { Component } from '@angular/core';
import { HitCircles } from '../effects/hit-circles';

/**
 * Purely decorative backdrop: two blurred glows that drift slowly (frozen when
 * the visitor prefers reduced motion, see styles.css) and the hit circles that
 * react to the mouse. Hidden from assistive tech.
 */
@Component({
  selector: 'app-background',
  imports: [HitCircles],
  host: { 'aria-hidden': 'true', class: 'pointer-events-none fixed inset-0 -z-10 overflow-hidden' },
  template: `
    <div
      class="animate-drift absolute -top-40 -left-32 size-[32rem] rounded-full bg-glow-1 blur-3xl"
    ></div>
    <div
      class="animate-drift-slow absolute top-1/3 -right-40 size-[28rem] rounded-full bg-glow-2 blur-3xl"
    ></div>
    <app-hit-circles />
  `,
})
export class Background {}
