import { Component } from '@angular/core';
import { Home } from './pages/home/home';
import { Pedagio } from './pages/pedagio/pedagio';
import { Button } from "./shared/components/button/button";

@Component({
  selector: 'app-root',
  imports: [Home, Pedagio, Button],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  showPedagio: boolean = true;
  showHome: boolean = false;

  toggleView() {
    this.showHome = !this.showHome;
    this.showPedagio = !this.showPedagio;
  }
}
