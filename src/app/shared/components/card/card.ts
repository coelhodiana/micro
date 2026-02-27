import { Component, input, output } from '@angular/core';
import { Button } from '../button/button';
import { CardProps } from './card.interface';

@Component({
  selector: 'app-card',
  imports: [Button],
  templateUrl: './card.html',
  styleUrl: './card.scss',
})
export class Card {
  cardProps = input<CardProps>({
    title: '',
    article: '',
    buttonLabel: ''
  });
  onClick = output<string>();

  handleClick(label: string) {
    this.onClick.emit(label);
  }
}
