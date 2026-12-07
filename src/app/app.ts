
/*
* File: app.ts
* Author: Méhes Ádám
* Copyright: 2026, Méhes Ádám
* Group: Szoft II-E
* Date: 2026-12-07
* Github: https://github.com/BopAdam/legjobbzen-k.git
* Licenc: MIT
*/








import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  imports: [RouterOutlet, RouterLink],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('legjobbzenek');
}
