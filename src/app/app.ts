import { Component, signal } from '@angular/core';
import { Index } from './components/pages/index';

@Component({
  selector: 'app-root',
  imports: [Index],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('angular-users');
}
