import { Component } from '@angular/core';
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
export class Home {}
