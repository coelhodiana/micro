import { QualidadeStore } from './shared/store/qualidade';
import { Component, computed, input, output, signal, inject } from '@angular/core';
import { Home } from './pages/home/home';
import { Pedagio } from './pages/pedagio/pedagio';
import { CardProps } from './shared/components/card/card.interface';
import { Bens } from './pages/qualidade/bens/bens';
import { PageName } from './shared/types/page.types';
import { Exploracao } from './pages/qualidade/exploracao/exploracao';
import { Decisao } from './pages/qualidade/decisao/decisao';
import { Button } from './shared/components/button/button';

@Component({
  selector: 'micro-app',
  imports: [Home, Pedagio, Bens, Exploracao, Decisao, Button],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  qualidadeStore = inject(QualidadeStore);
  buttonClick = output<any>();
  pagename = signal<PageName>('decisao');
  content = input<CardProps[]>([]);

  showHome = computed(() => this.pagename() === 'home');
  showPedagio = computed(() => this.pagename() === 'pedagio');
  showBens = computed(() => this.pagename() === 'bens');
  showExploracao = computed(() => this.pagename() === 'exploracao');
  showDecisao = computed(() => this.pagename() === 'decisao');

  handleButtonClick(data?: any) {
    this.buttonClick.emit(data);
  }

  changePage(page: PageName) {
    this.pagename.set(page);
  }
}
