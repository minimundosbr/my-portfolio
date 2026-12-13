import {
  Component,
  DOCUMENT,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  viewChild,
} from '@angular/core';
import { pointerEffectsAllowed, prepareCanvas, readToken } from './canvas';

interface TrailPoint {
  x: number;
  y: number;
  born: number;
}

const LIFETIME_MS = 320;
const DOT_RADIUS = 8;
const DOT_SPACING = 5;

/**
 * osu!-style cursor trail. Decorative: the native cursor stays visible, and
 * the drawing loop stops as soon as the trail has faded.
 */
@Component({
  selector: 'app-cursor-trail',
  host: { 'aria-hidden': 'true', class: 'pointer-events-none fixed inset-0 z-50' },
  template: `<canvas #canvas class="size-full"></canvas>`,
})
export class CursorTrail {
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly window = inject(DOCUMENT).defaultView;

  private points: TrailPoint[] = [];
  private last: { x: number; y: number } | null = null;
  private frame = 0;

  constructor() {
    const destroyRef = inject(DestroyRef);

    // Browser only, cleanup included: the server's window has no animation frames.
    // Plain listeners: pointermove is too frequent to go through change detection.
    afterNextRender(() => {
      const win = this.window;
      if (!win) {
        return;
      }
      const listeners = new AbortController();
      destroyRef.onDestroy(() => {
        listeners.abort();
        win.cancelAnimationFrame(this.frame);
      });
      const options = { passive: true, signal: listeners.signal };
      const root = win.document.documentElement;
      win.addEventListener('pointermove', (event) => this.extend(event), options);
      root.addEventListener('pointerleave', () => (this.last = null), options);
    });
  }

  private extend(event: PointerEvent): void {
    const win = this.window;
    if (!win || event.pointerType !== 'mouse' || !pointerEffectsAllowed(win)) {
      return;
    }
    const to = { x: event.clientX, y: event.clientY };
    const from = this.last ?? to;
    const steps = Math.max(1, Math.round(Math.hypot(to.x - from.x, to.y - from.y) / DOT_SPACING));
    const born = win.performance.now();
    for (let step = 1; step <= steps; step++) {
      const progress = step / steps;
      this.points.push({
        x: from.x + (to.x - from.x) * progress,
        y: from.y + (to.y - from.y) * progress,
        born,
      });
    }
    this.last = to;
    this.frame ||= win.requestAnimationFrame((now) => this.draw(win, now));
  }

  private draw(win: Window, now: number): void {
    this.frame = 0;
    this.points = this.points.filter((point) => now - point.born < LIFETIME_MS);
    const context = prepareCanvas(this.canvas().nativeElement, win);
    if (!context || !this.points.length) {
      return;
    }
    context.fillStyle = readToken(win, '--accent');
    for (const point of this.points) {
      const life = Math.min(1, 1 - (now - point.born) / LIFETIME_MS);
      context.globalAlpha = life * 0.35;
      context.beginPath();
      context.arc(point.x, point.y, DOT_RADIUS * life, 0, Math.PI * 2);
      context.fill();
    }
    context.globalAlpha = 1;
    this.frame = win.requestAnimationFrame((next) => this.draw(win, next));
  }
}
