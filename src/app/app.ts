import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent],
  template: `
    <app-navbar></app-navbar>
    <main style="min-height:calc(100vh - 80px);padding:2rem;max-width:1200px;margin:0 auto">
      <router-outlet></router-outlet>
    </main>
  `
})
export class AppComponent {}
