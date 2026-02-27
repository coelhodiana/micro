import { Component, EventEmitter, Output } from '@angular/core';
import { Title } from '../../shared/components/title/title';
import { Card } from '../../shared/components/card/card';

@Component({
  selector: 'app-pedagio',
  imports: [Title, Card],
  templateUrl: './pedagio.html',
  styleUrl: './pedagio.scss',
})
export class Pedagio {
  @Output() onButtonClick = new EventEmitter<any>();

  handleClick(label: string) {
    this.onButtonClick.emit({
      label,
      source: 'pedagio',
      timestamp: new Date(),
    });
  }
}
