import {
  Component,
  input,
  OnInit,
  OnChanges,
  SimpleChanges,
  Output,
  EventEmitter,
} from '@angular/core';
import { Home } from './pages/home/home';
import { Pedagio } from './pages/pedagio/pedagio';
import { CardProps } from './shared/components/card/card.interface';

type PageName = 'home' | 'pedagio';

@Component({
  selector: 'micro-app',
  imports: [Home, Pedagio],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit, OnChanges {
  @Output() buttonClick = new EventEmitter<any>();
  pagename = input<PageName>('home');
  content = input<CardProps[]>([]);
  showPedagio: boolean = false;
  showHome: boolean = false;

  ngOnInit() {
    console.log(this.content);

    this.updatePage();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['pagename']) {
      this.updatePage();
    }
  }

  private updatePage() {
    if (this.pagename() === 'home') {
      this.showHome = true;
      this.showPedagio = false;
    }

    if (this.pagename() === 'pedagio') {
      this.showHome = false;
      this.showPedagio = true;
    }
  }

  handleButtonClick(data?: any) {
    console.log('Button click event received in App component:', data);
    this.buttonClick.emit(data);
  }
}
