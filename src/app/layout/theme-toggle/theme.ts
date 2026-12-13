import { DOCUMENT, Service, afterNextRender, inject, signal } from '@angular/core';

export type ThemeName = 'light' | 'dark';

/** Also read by the inline script in index.html. */
const STORAGE_KEY = 'theme';

/**
 * Holds the active color theme. The inline script in index.html picks the
 * first one before paint (saved choice, else the OS preference) and stores it
 * in `<html data-theme>`, which is what styles.css reads.
 */
@Service()
export class Theme {
  private readonly document = inject(DOCUMENT);
  private readonly root = this.document.documentElement;

  private readonly state = signal<ThemeName>(
    this.root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light',
  );
  readonly current = this.state.asReadonly();

  constructor() {
    afterNextRender(() => this.syncThemeColor());
  }

  toggle(): void {
    const next = this.state() === 'dark' ? 'light' : 'dark';
    this.state.set(next);
    this.root.setAttribute('data-theme', next);
    this.syncThemeColor();
    try {
      this.document.defaultView?.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage can be blocked by the browser; the choice then lasts until reload.
    }
  }

  /** Makes the mobile browser bar follow the active theme instead of the OS. */
  private syncThemeColor(): void {
    const metas = this.document.querySelectorAll<HTMLMetaElement>('meta[data-theme-color]');
    for (const meta of metas) {
      meta.media = meta.getAttribute('data-theme-color') === this.state() ? 'all' : 'not all';
    }
  }
}
