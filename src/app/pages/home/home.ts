import { Component, inject } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { Hero } from './sections/hero/hero';
import { About } from './sections/about/about';
import { Contact } from './sections/contact/contact';
import { Projects } from './sections/projects/projects';
import { Experience } from './sections/experience/experience';

@Component({
  imports: [Hero, About, Contact, Projects, Experience],
  selector: 'app-home',
  styleUrls: ['./home.css'],
  templateUrl: './home.html',
})
export class Home {
  constructor() {
    // index.html is not localized, so the description is set here at prerender time.
    inject(Meta).updateTag({
      name: 'description',
      content: $localize`:@@meta.description:Victor Fogaça, full-stack developer working with C, C++ and Go in embedded systems and back-end, and building web interfaces with Angular and TypeScript.`,
    });
  }
}
