import { Component } from '@angular/core';
import { Hero } from './sections/hero/hero';
import { About } from './sections/about/about';
import { Contact } from './sections/contact/contact';

@Component({
  imports: [Hero, About, Contact],
  selector: 'app-home',
  styleUrls: ['./home.css'],
  templateUrl: './home.html',
})
export class Home {}
