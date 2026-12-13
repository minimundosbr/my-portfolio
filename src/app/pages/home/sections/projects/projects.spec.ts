import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Projects } from './projects';
import { PROJECTS } from './projects.data';

describe('Projects', () => {
  let component: Projects;
  let fixture: ComponentFixture<Projects>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Projects],
    }).compileComponents();

    fixture = TestBed.createComponent(Projects);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should link to the repository, else the website, else show no link', () => {
    const cards = (fixture.nativeElement as HTMLElement).querySelectorAll(
      'section > div > ul > li',
    );
    expect(cards.length).toBe(PROJECTS.length);
    PROJECTS.forEach((project, i) => {
      const href = cards[i].querySelector('a')?.getAttribute('href');
      expect(href).toBe(project.repoUrl ?? project.siteUrl);
      expect(cards[i].textContent.includes('Private code')).toBe(!project.repoUrl);
    });
  });
});
