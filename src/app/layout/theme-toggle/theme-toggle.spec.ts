import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ThemeToggle } from './theme-toggle';

describe('ThemeToggle', () => {
  const root = document.documentElement;

  async function render(): Promise<[ComponentFixture<ThemeToggle>, HTMLButtonElement]> {
    const fixture = TestBed.createComponent(ThemeToggle);
    await fixture.whenStable();
    return [fixture, fixture.nativeElement.querySelector('button')];
  }

  afterEach(() => {
    root.removeAttribute('data-theme');
    localStorage.clear();
  });

  it('should start from the theme set on the document', async () => {
    root.setAttribute('data-theme', 'dark');
    const [, button] = await render();
    expect(button.getAttribute('aria-pressed')).toBe('true');
  });

  it('should switch the theme and save the choice', async () => {
    root.setAttribute('data-theme', 'light');
    const [fixture, button] = await render();

    button.click();
    await fixture.whenStable();
    expect(root.getAttribute('data-theme')).toBe('dark');
    expect(button.getAttribute('aria-pressed')).toBe('true');
    expect(localStorage.getItem('theme')).toBe('dark');

    button.click();
    await fixture.whenStable();
    expect(root.getAttribute('data-theme')).toBe('light');
    expect(localStorage.getItem('theme')).toBe('light');
  });
});
