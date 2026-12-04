import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MainNav } from './partials/main-nav/main-nav';
import { Footer } from './partials/footer/footer';

@Component({
  selector: 'app-root',
  // import components
  imports: [RouterOutlet, MainNav, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('frontend');
}
