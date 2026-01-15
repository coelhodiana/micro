import { Component, Input, OnInit, HostListener, OnChanges, SimpleChanges } from '@angular/core';
import { Home } from './pages/home/home';
import { Pedagio } from './pages/pedagio/pedagio';

@Component({
  selector: 'micro-app',
  imports: [Home, Pedagio],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit, OnChanges {
  @Input() pagename: string = '';
  showPedagio: boolean = false;
  showHome: boolean = false;

  ngOnInit() {
    this.updatePage();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['pagename']) {
      this.updatePage();
    }
  }

  private updatePage() {
    if (this.pagename === 'home') {
      this.showHome = true;
      this.showPedagio = false;
    }

    if (this.pagename === 'pedagio') {
      this.showHome = false;
      this.showPedagio = true;
    }
  }
}
