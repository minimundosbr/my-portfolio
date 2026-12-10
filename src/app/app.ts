import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Background } from './layout/background/background';
import { Header } from './layout/header/header';
import { Footer } from './layout/footer/footer';

@Component({
  imports: [RouterOutlet, Background, Header, Footer],
  selector: 'app-root',
  styleUrls: ['./app.css'],
  templateUrl: './app.html',
})
export class App {}
