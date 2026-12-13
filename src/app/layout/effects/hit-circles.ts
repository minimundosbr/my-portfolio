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

interface HitCircle {
  x: number;
  y: number;
  label: string;
  color: string;
  /** 0 is hidden, 1 is fully shown with the approach ring closed. */
  progress: number;
  /** Whether the spot has no text, card or control over it. */
  free: boolean;
  hitAt: number | null;
}

const RADIUS = 34;
const CELL = 150;
/** Distance from the mouse, in px, at which a circle shows up. */
const REACH = 240;
const APPEAR_MS = 450;
const HIDE_MS = 250;
const HIT_MS = 500;
const RESPAWN_MS = 1500;
const COLORS = ['--accent', '--accent-2', '--accent-3'];
const OCCUPIED = 'header, h1, h2, h3, p, ul, ol, pre, a, button, [data-card]';

/** Repeatable pseudo-random number between 0 and 1. */
function noise(seed: number): number {
  const value = Math.sin(seed * 127.1) * 43758.5453;
  return value - Math.floor(value);
}

/**
 * osu! hit circles hidden in the empty areas of the page. They show up when
 * the mouse gets close and burst when clicked. Purely decorative: they do
 * nothing else, so they are hidden from assistive tech.
 */
@Component({
  selector: 'app-hit-circles',
  host: { 'aria-hidden': 'true', class: 'pointer-events-none fixed inset-0' },
  template: `<canvas #canvas class="size-full"></canvas>`,
})
export class HitCircles {
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly window = inject(DOCUMENT).defaultView;

  private circles: HitCircle[] = [];
  private mouse: { x: number; y: number } | null = null;
  private frame = 0;
  private lastFrame = 0;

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
      this.placeCircles(win);
      win.addEventListener('resize', () => this.placeCircles(win), options);
      win.addEventListener('scroll', () => this.update(win), options);
      win.addEventListener('pointerdown', (event) => this.hit(win, event), options);
      win.addEventListener(
        'pointermove',
        (event) => {
          if (event.pointerType === 'mouse' && pointerEffectsAllowed(win)) {
            this.mouse = { x: event.clientX, y: event.clientY };
            this.update(win);
          }
        },
        options,
      );
      win.document.documentElement.addEventListener(
        'pointerleave',
        () => {
          this.mouse = null;
          this.update(win);
        },
        options,
      );
    });
  }

  /** Spreads circles over a loose grid, so they never overlap. */
  private placeCircles(win: Window): void {
    const columns = Math.max(1, Math.floor(win.innerWidth / CELL));
    const rows = Math.max(1, Math.floor(win.innerHeight / CELL));
    const cellWidth = win.innerWidth / columns;
    const cellHeight = win.innerHeight / rows;
    this.circles = Array.from({ length: columns * rows }, (_, index) => ({
      x: (index % columns) * cellWidth + RADIUS + noise(index + 1) * (cellWidth - RADIUS * 2),
      y:
        Math.floor(index / columns) * cellHeight +
        RADIUS +
        noise(index + 101) * (cellHeight - RADIUS * 2),
      label: String((index % 9) + 1),
      color: COLORS[index % COLORS.length],
      progress: 0,
      free: false,
      hitAt: null,
    }));
    this.update(win);
  }

  private update(win: Window): void {
    for (const circle of this.circles) {
      circle.free = this.isNear(circle) && this.isFree(win.document, circle);
    }
    if (!this.frame && this.circles.some((circle) => this.isMoving(circle))) {
      this.lastFrame = win.performance.now();
      this.frame = win.requestAnimationFrame((now) => this.draw(win, now));
    }
  }

  private isNear(circle: HitCircle): boolean {
    const mouse = this.mouse;
    return mouse !== null && Math.hypot(circle.x - mouse.x, circle.y - mouse.y) < REACH;
  }

  private isFree(document: Document, { x, y }: HitCircle): boolean {
    for (let angle = 0; angle < 8; angle++) {
      const dx = Math.cos((angle * Math.PI) / 4) * RADIUS;
      const dy = Math.sin((angle * Math.PI) / 4) * RADIUS;
      if (document.elementFromPoint(x + dx, y + dy)?.closest(OCCUPIED)) {
        return false;
      }
    }
    return !document.elementFromPoint(x, y)?.closest(OCCUPIED);
  }

  private isMoving(circle: HitCircle): boolean {
    return circle.hitAt !== null || circle.progress !== (circle.free ? 1 : 0);
  }

  private hit(win: Window, event: PointerEvent): void {
    const circle = this.circles.find(
      ({ x, y, free, progress, hitAt }) =>
        free &&
        hitAt === null &&
        progress > 0.3 &&
        Math.hypot(x - event.clientX, y - event.clientY) <= RADIUS,
    );
    if (circle) {
      circle.hitAt = win.performance.now();
      this.update(win);
    }
  }

  private draw(win: Window, now: number): void {
    this.frame = 0;
    const context = prepareCanvas(this.canvas().nativeElement, win);
    if (!context) {
      return;
    }
    const elapsed = now - this.lastFrame;
    this.lastFrame = now;
    context.textAlign = 'center';
    context.textBaseline = 'middle';

    for (const circle of this.circles) {
      const color = readToken(win, circle.color);
      if (circle.hitAt !== null) {
        this.drawHit(context, circle, color, (now - circle.hitAt) / HIT_MS);
        if (now - circle.hitAt > RESPAWN_MS) {
          circle.hitAt = null;
          circle.progress = 0;
        }
        continue;
      }
      circle.progress = circle.free
        ? Math.min(1, circle.progress + elapsed / APPEAR_MS)
        : Math.max(0, circle.progress - elapsed / HIDE_MS);
      if (circle.progress > 0) {
        this.drawCircle(context, circle, color);
      }
    }
    context.globalAlpha = 1;

    if (this.circles.some((circle) => this.isMoving(circle))) {
      this.frame = win.requestAnimationFrame((next) => this.draw(win, next));
    }
  }

  private drawCircle(context: CanvasRenderingContext2D, circle: HitCircle, color: string): void {
    const { x, y, label, progress } = circle;
    context.fillStyle = color;
    context.strokeStyle = color;
    context.globalAlpha = progress * 0.25;
    this.arc(context, x, y, RADIUS);
    context.fill();
    context.globalAlpha = progress * 0.9;
    context.lineWidth = 4;
    this.arc(context, x, y, RADIUS - 2);
    context.stroke();
    context.font = '800 26px Nunito, sans-serif';
    context.fillText(label, x, y + 2);
    // Approach ring: closes in on the circle as it appears.
    context.lineWidth = 2;
    this.arc(context, x, y, RADIUS * (1 + 1.6 * (1 - progress)) + 4);
    context.stroke();
  }

  private drawHit(
    context: CanvasRenderingContext2D,
    { x, y }: HitCircle,
    color: string,
    time: number,
  ): void {
    if (time >= 1) {
      return;
    }
    context.fillStyle = color;
    context.strokeStyle = color;
    context.globalAlpha = 1 - time;
    context.lineWidth = 4 * (1 - time) + 1;
    this.arc(context, x, y, RADIUS * (1 + time * 0.6));
    context.stroke();
    context.font = '800 24px Nunito, sans-serif';
    context.fillText('300', x, y - time * 18);
  }

  private arc(context: CanvasRenderingContext2D, x: number, y: number, radius: number): void {
    context.beginPath();
    context.arc(x, y, radius, 0, Math.PI * 2);
  }
}
