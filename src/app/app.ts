import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Background } from './layout/background/background';
import { Header } from './layout/header/header';
import { Footer } from './layout/footer/footer';
import { CursorTrail } from './layout/effects/cursor-trail';

@Component({
  imports: [RouterOutlet, Background, Header, Footer, CursorTrail],
  selector: 'app-root',
  styleUrls: ['./app.css'],
  templateUrl: './app.html',
})
export class App {}
