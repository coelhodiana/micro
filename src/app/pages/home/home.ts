import { Card } from './../../shared/components/card/card';
import { Component, EventEmitter, Output, Input } from '@angular/core';
import { Title } from '../../shared/components/title/title';
import { CardProps } from '../../shared/components/card/card.interface';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [Card, Title, CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  @Input() content: CardProps[] = [];
  @Output() onButtonClick = new EventEmitter<any>();

  handleClick(label: string) {
    this.onButtonClick.emit({
      label,
      source: 'home',
      timestamp: new Date(),
    });
  }
}
