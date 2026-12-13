/** Pointer effects only run with a real mouse and when motion is welcome. */
export function pointerEffectsAllowed(win: Window): boolean {
  return win.matchMedia(
    '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
  ).matches;
}

/** Matches the canvas to the viewport, clears it and returns a context in CSS pixels. */
export function prepareCanvas(
  canvas: HTMLCanvasElement,
  win: Window,
): CanvasRenderingContext2D | null {
  const ratio = win.devicePixelRatio || 1;
  const width = Math.round(win.innerWidth * ratio);
  const height = Math.round(win.innerHeight * ratio);
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }
  const context = canvas.getContext('2d');
  context?.setTransform(ratio, 0, 0, ratio, 0, 0);
  context?.clearRect(0, 0, win.innerWidth, win.innerHeight);
  return context;
}

/** Reads a design token from styles.css, so canvases follow the active theme. */
export function readToken(win: Window, name: string): string {
  return win.getComputedStyle(win.document.documentElement).getPropertyValue(name).trim();
}
