import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Button } from '../button/button';
import { CardProps } from './card.interface';

@Component({
  selector: 'app-card',
  imports: [Button],
  templateUrl: './card.html',
  styleUrl: './card.scss',
})
export class Card {
  @Input() cardProps: CardProps = {
    title: '',
    article: '',
    buttonLabel: ''
  };
  @Output() onClick = new EventEmitter();

  handleClick(label: string) {
    this.onClick.emit(label);
  }
}
