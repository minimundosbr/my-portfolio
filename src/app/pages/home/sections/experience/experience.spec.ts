import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Experience } from './experience';
import { EXPERIENCES } from './experience.data';

describe('Experience', () => {
  let component: Experience;
  let fixture: ComponentFixture<Experience>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Experience],
    }).compileComponents();

    fixture = TestBed.createComponent(Experience);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render highlights as a list only for experiences that have them', () => {
    const items = (fixture.nativeElement as HTMLElement).querySelectorAll('ol > li');
    expect(items.length).toBe(EXPERIENCES.length);
    EXPERIENCES.forEach((exp, i) => {
      expect(items[i].querySelectorAll('ul').length).toBe(exp.highlights ? 1 : 0);
      expect(items[i].querySelectorAll('ul > li').length).toBe(exp.highlights?.length ?? 0);
    });
  });
});
