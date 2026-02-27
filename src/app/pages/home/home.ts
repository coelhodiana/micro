import { Card } from './../../shared/components/card/card';
import { Component, input, output } from '@angular/core';
import { Title } from '../../shared/components/title/title';
import { CardProps } from '../../shared/components/card/card.interface';

@Component({
  selector: 'app-home',
  imports: [Card, Title],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  content = input<CardProps[]>([]);
  onButtonClick = output<any>();

  handleClick(label: string) {
    this.onButtonClick.emit({
      label,
      source: 'home',
      timestamp: new Date(),
    });
  }
}
