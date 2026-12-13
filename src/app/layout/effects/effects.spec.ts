import { Type } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { CursorTrail } from './cursor-trail';
import { HitCircles } from './hit-circles';

/** jsdom has no canvas, matchMedia or layout, so they are faked here. */
describe('Pointer effects', () => {
  const context = {
    setTransform: vi.fn(),
    clearRect: vi.fn(),
    beginPath: vi.fn(),
    arc: vi.fn(),
    fill: vi.fn(),
    stroke: vi.fn(),
    fillText: vi.fn(),
  };
  let frames: FrameRequestCallback[];
  let now: number;
  let allowed: boolean;
  let elementAtPoint: Element | null;

  beforeEach(() => {
    frames = [];
    now = 0;
    allowed = true;
    elementAtPoint = document.body;
    vi.clearAllMocks();
    vi.spyOn(performance, 'now').mockImplementation(() => now);
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(
      context as unknown as RenderingContext,
    );
    vi.stubGlobal('matchMedia', () => ({ matches: allowed }));
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((frame) => frames.push(frame));
    document.elementFromPoint = () => elementAtPoint;
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  async function render(component: Type<unknown>): Promise<void> {
    await TestBed.createComponent(component).whenStable();
    frames = [];
  }

  function pointer(type: string, x: number, y: number): void {
    const event = new MouseEvent(type, { clientX: x, clientY: y });
    Object.defineProperty(event, 'pointerType', { value: 'mouse' });
    window.dispatchEvent(event);
  }

  /** Runs animation frames until the loop stops; fails if it never does. */
  function runFrames(): void {
    for (let count = 0; frames.length; count++) {
      expect(count).toBeLessThan(500);
      now += 16;
      frames.shift()?.(now);
    }
  }

  it('should draw a trail behind the mouse and stop once it fades', async () => {
    await render(CursorTrail);
    pointer('pointermove', 10, 10);
    pointer('pointermove', 60, 10);
    runFrames();
    expect(context.fill).toHaveBeenCalled();
  });

  it('should show circles close to the mouse and burst them on click', async () => {
    await render(HitCircles);
    pointer('pointermove', 300, 300);
    runFrames();
    expect(context.fillText).toHaveBeenCalled();
    expect(context.fillText).not.toHaveBeenCalledWith('300', expect.anything(), expect.anything());

    const [, x, y] = context.fillText.mock.lastCall as [string, number, number];
    pointer('pointerdown', x, y - 2);
    runFrames();
    expect(context.fillText).toHaveBeenCalledWith('300', expect.anything(), expect.anything());
  });

  it('should keep circles away from text', async () => {
    elementAtPoint = document.createElement('p');
    await render(HitCircles);
    pointer('pointermove', 300, 300);
    expect(frames.length).toBe(0);
  });

  it.each([CursorTrail, HitCircles])(
    'should be destroyed safely where there are no animation frames, as on the server (%o)',
    (component: Type<unknown>) => {
      vi.stubGlobal('cancelAnimationFrame', undefined);
      const fixture = TestBed.createComponent(component);
      expect(() => fixture.destroy()).not.toThrow();
    },
  );

  it.each([CursorTrail, HitCircles])(
    'should do nothing on touch or with reduced motion (%o)',
    async (component) => {
      allowed = false;
      await render(component);
      pointer('pointermove', 300, 300);
      expect(frames.length).toBe(0);
    },
  );
});
