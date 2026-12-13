import { Component, computed, inject } from '@angular/core';
import { Theme } from './theme';

/**
 * Switches between light and dark mode. Both icons are rendered and CSS shows
 * the one for the active theme, so the prerendered page is right before hydration.
 */
@Component({
  selector: 'app-theme-toggle',
  template: `
    <button
      type="button"
      class="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-border text-foreground transition-colors duration-200 hover:border-accent hover:text-accent"
      aria-label="Dark mode"
      i18n-aria-label="@@nav.darkMode"
      [attr.aria-pressed]="isDark()"
      (click)="theme.toggle()"
    >
      <svg
        class="size-5 dark:hidden"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="4" />
        <path
          d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"
        />
      </svg>
      <svg
        class="hidden size-5 dark:block"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      </svg>
    </button>
  `,
})
export class ThemeToggle {
  protected readonly theme = inject(Theme);
  protected readonly isDark = computed(() => this.theme.current() === 'dark');
}
