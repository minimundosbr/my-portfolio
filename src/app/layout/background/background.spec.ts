import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Background } from './background';

describe('Background', () => {
  let fixture: ComponentFixture<Background>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Background],
    }).compileComponents();

    fixture = TestBed.createComponent(Background);
    await fixture.whenStable();
  });

  it('should be hidden from assistive technology', () => {
    expect(fixture.nativeElement.getAttribute('aria-hidden')).toBe('true');
  });
});
