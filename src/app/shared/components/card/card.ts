import { Component, Input } from '@angular/core';
import { Button } from '../button/button';

type CardProps = {
  title: string;
  article: string;
  buttonLabel: string;
}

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
}
